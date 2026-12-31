import { Hono } from "hono";
import { readAuditTrail, recordAuditEvent } from "../lib/audit-trail";
import type { AppEnv } from "../types";

/* GET /api/audit-trail?number=SO-1329 | ?id=<record id> [&from=&to=] — a record's change history (0783): who, when,
 * the action, and the changed fields before and after. Whoever may read the record may read its trail
 * (lib/audit-trail.ts asks the record's own row-level security). Read-only: the trail has no update or delete door.
 *
 * POST /api/audit-trail/sign-out — the web app says a person is signing out, before it drops the session. */

const auditTrailRouter = new Hono<AppEnv>();

auditTrailRouter.get("/", async (c) => {
  const answer = await readAuditTrail(c.env, c.var.auth, {
    number: c.req.query("number"),
    id: c.req.query("id"),
    from: c.req.query("from"),
    to: c.req.query("to"),
  });
  return c.json(answer.body, answer.status);
});

auditTrailRouter.post("/sign-out", async (c) => {
  const auth = c.var.auth;
  await recordAuditEvent(c.env, {
    action: "sign_out",
    actorId: auth.id,
    actorRole: auth.role,
    table: "app_users",
    recordId: auth.id,
    ip: c.req.header("cf-connecting-ip") ?? null,
  });
  return c.body(null, 204);
});

export default auditTrailRouter;
