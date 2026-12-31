import { createMiddleware } from "hono/factory";
import { getStaffContext } from "../lib/staff-token";
import type { AppEnv } from "../types";

/* WHO THE AUDIT TRAIL NAMES (0783).
 *
 * The database records every write with the account in the request's token. Two things it cannot see on its own:
 *   - the account the API acted for when it writes with the server key (the token there is the server's), and
 *   - the real person behind a shared store login: the salesperson whose PIN is in use (0233 staff token).
 * Both ride on this request's own copy of `env` as headers, which `userClient` and `adminClient` send. The
 * database believes `x-carres-actor-id` only from the server key. Nothing here can refuse a request. */

const STORE_ROLES = new Set(["dealer", "showroom", "salesperson"]);

function requestId(header: string | undefined): string {
  return header && /^[\w-]{1,100}$/.test(header) ? header : crypto.randomUUID();
}

function routeOf(method: string, path: string): string {
  return `${method} ${path}`.slice(0, 300);
}

/** Every request: the route and a request id, so a write from a webhook or a cron-free public door is still placed. */
export const auditRouteMiddleware = createMiddleware<AppEnv>(async (c, next) => {
  c.env = {
    ...c.env,
    AUDIT_HEADERS: {
      "x-carres-route": routeOf(c.req.method, c.req.path),
      "x-carres-request-id": requestId(c.req.header("cf-ray")),
    },
  };
  await next();
});

/** Signed-in requests (after authMiddleware): the actor, and the person behind a store login. */
export const auditActorMiddleware = createMiddleware<AppEnv>(async (c, next) => {
  const auth = c.var.auth;
  const headers: Record<string, string> = {
    ...c.env.AUDIT_HEADERS,
    "x-carres-route": routeOf(c.req.method, c.req.path),
    "x-carres-actor-id": auth.id,
    "x-carres-actor-role": auth.role,
  };
  headers["x-carres-request-id"] ??= requestId(c.req.header("cf-ray"));
  if (STORE_ROLES.has(auth.role)) {
    const staff = await getStaffContext(c).catch(() => null);
    if (staff?.sid) headers["x-carres-on-behalf-of"] = staff.sid;
  }
  c.env = { ...c.env, AUDIT_HEADERS: headers };
  await next();
});
