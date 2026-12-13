import { Hono } from "hono";
import { z } from "zod";
import { recordAuditEvent } from "../../lib/audit-trail";
import { adminClient } from "../../lib/supabase";
import type { AppEnv } from "../../types";

/* POST /public/sign-in-failed {email} — the sign-in page reports a refused password (0783).
 *
 * The browser signs in with Supabase directly, so a wrong password never reaches this API or the database's
 * sign-in hook; the page says so here. No login is needed (nobody is signed in), so the door is narrow: it records
 * only an attempt on an account that exists, it answers 204 whatever happened (it never says whether an email has
 * an account), and one address may report at most 30 a minute per Worker instance. */

const signInFailedRouter = new Hono<AppEnv>();

const bodySchema = z.object({ email: z.string().trim().toLowerCase().email().max(254) });

const WINDOW_MS = 60_000;
const PER_WINDOW = 30;
const recent = new Map<string, { at: number; n: number }>();

function tooMany(ip: string): boolean {
  const now = Date.now();
  const seen = recent.get(ip);
  if (!seen || now - seen.at > WINDOW_MS) {
    if (recent.size > 5000) recent.clear();
    recent.set(ip, { at: now, n: 1 });
    return false;
  }
  seen.n += 1;
  return seen.n > PER_WINDOW;
}

export function _resetSignInFailedLimitForTesting() {
  recent.clear();
}

signInFailedRouter.post("/", async (c) => {
  const ip = c.req.header("cf-connecting-ip") ?? "unknown";
  const parsed = bodySchema.safeParse(await c.req.json().catch(() => null));
  if (!parsed.success || tooMany(ip)) return c.body(null, 204);
  const { data, error } = await adminClient(c.env)
    .from("app_users")
    .select("id")
    .eq("email", parsed.data.email)
    .limit(1);
  const account = !error ? ((data ?? []) as Array<{ id: string }>)[0] : undefined;
  if (account) {
    await recordAuditEvent(c.env, {
      action: "sign_in_failed",
      table: "app_users",
      recordId: account.id,
      detail: { email: parsed.data.email },
      ip,
    });
  }
  return c.body(null, 204);
});

export default signInFailedRouter;
