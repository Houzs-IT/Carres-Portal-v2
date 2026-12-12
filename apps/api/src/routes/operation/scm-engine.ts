import { Hono, type MiddlewareHandler } from "hono";
import { HTTPException } from "hono/http-exception";
import type { AppEnv } from "../../types";

/**
 * Supply Chain and Service Cases screens come from the engine: the supply chain code run as its own Worker and
 * site on Carres's Cloudflare, with its own database (engine/, docs/engine.md). POST /session signs the person
 * in there on their behalf, so the screens open inside the portal with no second sign-in. The shared secret
 * stays between the two Workers; the browser only gets the engine's session.
 */
const router = new Hono<AppEnv>();

const NOT_SET_UP = "Supply Chain is not set up on this environment yet.";
const UNREACHABLE = "Supply Chain could not be reached. Try again in a moment.";

const b64url = (bytes: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(bytes as ArrayBuffer))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

/** A 45-second statement of who is signed in, signed with the secret only the two Workers hold
 *  (checked by engine/backend/src/carres/sso.ts). */
export async function engineAssertion(secret: string, who: { email: string; role: string }, now = Date.now(), extra: { purpose: string; request: string } | null = null): Promise<string> {
  const enc = new TextEncoder();
  const body = b64url(enc.encode(JSON.stringify({ email: who.email, role: who.role, exp: now + 45_000, ...(extra ?? {}) })));
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return `${body}.${b64url(await crypto.subtle.sign("HMAC", key, enc.encode(body)))}`;
}

/** Operations staff and the principal; `hr`, whose portal menu now holds Houzs's Team, Mail Center and IT
 *  Support; and `finance`, whose portal menu now holds Houzs's Finance (owner, 11 Nov 2026). The engine decides again (engine/backend/src/carres/sso.ts ENGINE_ROLES)
 *  and gives a new person no pages until the owner picks their role there. */
const ENGINE_ROLES = new Set(["operation", "principal", "hr", "finance"]);
const requireEngineRole: MiddlewareHandler<AppEnv> = async (c, next) => {
  if (!ENGINE_ROLES.has(c.var.auth?.role ?? "")) throw new HTTPException(403, { message: "operation, Principal, HR or Finance only" });
  await next();
};

router.post("/session", requireEngineRole, async (c) => {
  const api = c.env.SCM_ENGINE_API, site = c.env.SCM_ENGINE_SITE, secret = c.env.SCM_ENGINE_SSO_SECRET;
  if (!api || !site || !secret) return c.json({ error: "not_set_up", message: NOT_SET_UP }, 501);
  const auth = c.var.auth;
  let res: Response;
  try {
    // Through the service binding when there is one: a public workers.dev call between two Workers of one
    // account is refused by Cloudflare.
    const call = c.env.SCM_ENGINE ? c.env.SCM_ENGINE.fetch.bind(c.env.SCM_ENGINE) : fetch;
    res = await call(`${api.replace(/\/+$/, "")}/api/carres-sso`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ assertion: await engineAssertion(secret, { email: auth.email, role: auth.role }) }),
    });
  } catch {
    return c.json({ error: "engine_unreachable", message: UNREACHABLE }, 502);
  }
  const body = (await res.json().catch(() => null)) as { token?: string; session_pass?: string; error?: string } | null;
  if (res.status === 403) return c.json({ error: "forbidden", message: body?.error ?? "Your account does not have access to Supply Chain." }, 403);
  if (!res.ok || !body?.token) return c.json({ error: "engine_refused", message: UNREACHABLE }, 502);
  return c.json({ site: site.replace(/\/+$/, ""), token: body.token, sessionPass: body.session_pass ?? null });
});

/**
 * The AI Connector's "Allow?" screen (/connect-ai). An AI app (Claude, ChatGPT) sends the person to the engine,
 * which sends them here with a request id; this answers for the signed-in person, server to server, with a
 * statement signed for that one request (engine/backend/src/carres/mcp/routes.ts POST /api/mcp/oauth/consent).
 * "describe" reads what is being asked; "allow" / "deny" answer it and return where the browser goes next.
 */
router.post("/mcp-consent", requireEngineRole, async (c) => {
  const api = c.env.SCM_ENGINE_API, secret = c.env.SCM_ENGINE_SSO_SECRET;
  if (!api || !secret) return c.json({ error: "not_set_up", message: NOT_SET_UP }, 501);
  const body = (await c.req.json().catch(() => null)) as { request?: unknown; decision?: unknown } | null;
  const request = typeof body?.request === "string" ? body.request : "";
  const decision = body?.decision;
  if (!/^mcpa_[A-Za-z0-9_-]{10,60}$/.test(request) || (decision !== "describe" && decision !== "allow" && decision !== "deny")) {
    return c.json({ error: "invalid", message: "This link is not valid. Start again from the AI app." }, 400);
  }
  const auth = c.var.auth;
  let res: Response;
  try {
    const call = c.env.SCM_ENGINE ? c.env.SCM_ENGINE.fetch.bind(c.env.SCM_ENGINE) : fetch;
    res = await call(`${api.replace(/\/+$/, "")}/api/mcp/oauth/consent`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        assertion: await engineAssertion(secret, { email: auth.email, role: auth.role }, Date.now(), { purpose: "mcp-consent", request }),
        request,
        decision,
      }),
    });
  } catch {
    return c.json({ error: "engine_unreachable", message: UNREACHABLE }, 502);
  }
  const out = (await res.json().catch(() => null)) as Record<string, unknown> | null;
  if (!out) return c.json({ error: "engine_refused", message: UNREACHABLE }, 502);
  if (!res.ok) {
    const message = typeof out.error === "string" ? out.error : UNREACHABLE;
    const status = res.status === 410 ? 410 : res.status === 401 || res.status === 403 ? 403 : 502;
    return c.json({ error: status === 410 ? "expired" : status === 403 ? "forbidden" : "engine_refused", message }, status);
  }
  return c.json(out);
});

export default router;
