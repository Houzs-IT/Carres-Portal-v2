import type { AuthContext, Bindings } from "../types";
import { readAuditTrail, type AuditTrailQuery } from "./audit-trail";

/* THE AI CONNECTOR'S `audit_trail` TOOL (owner, 13 Dec 2026), read-only.
 *
 * It answers exactly what `GET /api/audit-trail` answers for the same person: one reader (lib/audit-trail.ts), so
 * the connector can never see more than the record's own page would show. The portal has no connector of its own
 * on `main` yet (#2397 is open); registering this tool there is one line: `{ ...AUDIT_TRAIL_TOOL }` in its tool
 * list and `runAuditTrailTool` in its call switch. */

export const AUDIT_TRAIL_TOOL = {
  name: "audit_trail",
  title: "Audit trail of a record",
  description:
    "Who changed a Carres record, when, and every changed field before and after, by its document number (SO-1329, an invoice, receipt, DO, PO, voucher or request number) or its record id. Includes its lines and payments. Only records you may open. Passwords, PINs, tokens and bank or card numbers show as ***.",
  inputSchema: {
    type: "object",
    properties: {
      number: { type: "string", description: "A document number, e.g. SO-1329." },
      id: { type: "string", description: "A record id, when there is no document number." },
      from: { type: "string", description: "Only changes on or after this date (YYYY-MM-DD)." },
      to: { type: "string", description: "Only changes on or before this date (YYYY-MM-DD)." },
    },
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
} as const;

function text(v: unknown): string | undefined {
  return typeof v === "string" && v.trim() ? v.trim() : undefined;
}

export async function runAuditTrailTool(env: Bindings, auth: AuthContext, args: Record<string, unknown>) {
  const q: AuditTrailQuery = { number: text(args.number), id: text(args.id), from: text(args.from), to: text(args.to) };
  const answer = await readAuditTrail(env, auth, q);
  if (answer.status !== 200) return { isError: true, content: [{ type: "text", text: answer.body.message }] };
  return {
    content: [{ type: "text", text: JSON.stringify(answer.body) }],
    structuredContent: answer.body,
  };
}
