import { seesCost } from "@carres/shared";
import type { AuthContext, Bindings } from "../types";
import { resolveActorIdentities } from "./actor-names";
import { adminClient, userClient } from "./supabase";

/* THE AUDIT TRAIL (0783): who did what, when, and what each changed field was before and after.
 *
 * The database writes it (one trigger on every table, the sign-in hook). This file holds the two things the API
 * adds: the events only the API sees (a failed sign-in, a sign-out, a staff PIN), and the ONE reader, used by
 * `GET /api/audit-trail` and by the AI connector's `audit_trail` tool (lib/audit-trail-tool.ts).
 *
 * WHO MAY READ A RECORD'S TRAIL: whoever may read the record. The reader asks the record's own table with the
 * caller's token first, so row-level security, the store boundary and every page's own rule decide; nothing here
 * keeps a list of its own. A deleted record cannot be asked, so its trail is for principal only. A role that does
 * not see cost (Constitution §7) gets no cost, supplier or margin field in a before or after. Secrets were never
 * stored: the database wrote "***" in their place. */

export type AuditEventInput = {
  action: string;
  actorId?: string | null;
  actorRole?: string | null;
  onBehalfOfId?: string | null;
  table?: string | null;
  recordId?: string | null;
  detail?: Record<string, unknown> | null;
  ip?: string | null;
};

/** Records an event the database cannot see. Never throws: a lost row is logged, the action goes on. */
export async function recordAuditEvent(env: Bindings, e: AuditEventInput): Promise<void> {
  const headers = env.AUDIT_HEADERS ?? {};
  try {
    const { error } = await adminClient(env).rpc("audit_record_event", {
      p_action: e.action,
      p_actor_id: e.actorId ?? null,
      p_actor_role: e.actorRole ?? null,
      p_on_behalf_of_id: e.onBehalfOfId ?? headers["x-carres-on-behalf-of"] ?? null,
      p_table: e.table ?? null,
      p_record_id: e.recordId ?? null,
      p_detail: e.detail ?? null,
      p_route: headers["x-carres-route"] ?? null,
      p_request_id: headers["x-carres-request-id"] ?? null,
      p_ip: e.ip ?? null,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("[audit] event not recorded", {
      action: e.action,
      table: e.table ?? null,
      recordId: e.recordId ?? null,
      error: err instanceof Error ? err.message : String(err),
    });
  }
}

export type AuditTrailQuery = { number?: string; id?: string; from?: string; to?: string };

export type AuditChange = { field: string; before: unknown; after: unknown };

export type AuditTrailEvent = {
  at: string;
  action: string;
  table: string | null;
  recordId: string | null;
  recordNo: string | null;
  who: { id: string | null; name: string | null; role: string | null; isPerson: boolean | null };
  onBehalfOf: { id: string; name: string | null } | null;
  source: string;
  changes: AuditChange[];
  detail: Record<string, unknown> | null;
  route: string | null;
};

export type AuditTrailAnswer =
  | { status: 200; body: { records: Array<{ table: string; id: string; number: string | null; deleted: boolean }>; events: AuditTrailEvent[]; legacy: LegacyRow[]; truncated: boolean } }
  | { status: 400 | 404; body: { error: string; message: string } };

type LegacyRow = { at: string; role: string | null; who: string | null; action: string; ref: string | null };

type TrailRow = {
  occurred_at: string;
  actor_id: string | null;
  actor_role: string | null;
  on_behalf_of_id: string | null;
  source: string;
  action: string;
  table_name: string | null;
  record_id: string | null;
  record_no: string | null;
  parent_table: string | null;
  parent_id: string | null;
  changed_fields: string[] | null;
  before: Record<string, unknown> | null;
  after: Record<string, unknown> | null;
  detail: Record<string, unknown> | null;
  route: string | null;
};

const TRAIL_COLUMNS =
  "occurred_at,actor_id,actor_role,on_behalf_of_id,source,action,table_name,record_id,record_no,parent_table,parent_id,changed_fields,before,after,detail,route";
const MAX_SUBJECTS = 10;
const MAX_EVENTS = 1000;
const TABLE_NAME = /^[a-z][a-z0-9_]{0,62}$/;
const KEY = /^[A-Za-z0-9][A-Za-z0-9/_.:-]{0,99}$/;
const COST_FIELD = /(^|_)(cost|costs|supplier|supplier_id|supplier_code|supplier_rate_pct|supplier_share|margin|buy_price|cogs)(_|$)/i;

/** The document numbers a person types, and the table and column that hold each. Read with the caller's token. */
const NUMBER_COLUMNS: ReadonlyArray<readonly [table: string, column: string]> = [
  ["invoices", "invoice_no"],
  ["order_payments", "receipt_no"],
  ["ops_delivery_orders", "do_number"],
  ["purchase_orders", "id"],
  ["rental_agreements", "agreement_no"],
  ["sales_credit_notes", "credit_note_no"],
  ["payment_requests", "request_no"],
  ["payment_vouchers", "voucher_no"],
  ["supplier_bills", "bill_no"],
  ["other_receipts", "receipt_no"],
];

/** `so 1329`, `SO1329` and `SO-1329` are one Sales Order. */
export function normaliseDocumentNumber(raw: string): string {
  const compact = raw.trim().toUpperCase().replace(/\s+/g, "");
  const so = /^SO-?(\d{1,9})$/.exec(compact);
  return so ? `SO-${Number(so[1])}` : compact;
}

/** A role that does not see cost receives no cost, supplier or margin field. */
export function withoutCostFields<T extends Record<string, unknown> | null>(row: T): T {
  if (!row) return row;
  return Object.fromEntries(Object.entries(row).filter(([k]) => !COST_FIELD.test(k))) as T;
}

function changesOf(row: TrailRow, costHidden: boolean): AuditChange[] {
  const before = costHidden ? withoutCostFields(row.before) : row.before;
  const after = costHidden ? withoutCostFields(row.after) : row.after;
  if (row.changed_fields?.length) {
    return row.changed_fields
      .filter((f) => !(costHidden && COST_FIELD.test(f)))
      .map((field) => ({ field, before: before?.[field] ?? null, after: after?.[field] ?? null }));
  }
  const whole = after ?? before ?? {};
  return Object.entries(whole)
    .filter(([, v]) => v !== null)
    .map(([field, v]) => (after ? { field, before: null, after: v } : { field, before: v, after: null }));
}

type Subject = { table: string; id: string; number: string | null };

/** Answers a record's trail as the caller may see it. `number` is a document number; `id` is a record id. */
export async function readAuditTrail(env: Bindings, auth: AuthContext, q: AuditTrailQuery): Promise<AuditTrailAnswer> {
  const number = q.number?.trim() ? normaliseDocumentNumber(q.number) : null;
  const id = q.id?.trim() || null;
  if (!number && !id) return { status: 400, body: { error: "invalid_param", message: "Give a document number or a record id." } };
  if ((number && !KEY.test(number)) || (id && !KEY.test(id))) {
    return { status: 400, body: { error: "invalid_param", message: "That is not a document number or a record id." } };
  }
  for (const d of [q.from, q.to]) {
    if (d && Number.isNaN(Date.parse(d))) return { status: 400, body: { error: "invalid_param", message: "from and to are dates." } };
  }

  const sb = userClient(env, auth.jwt);
  const admin = adminClient(env);
  const principal = auth.role === "principal";
  const costHidden = !seesCost(auth.role);

  const candidates = new Map<string, Subject>();
  const add = (s: Subject) => {
    if (TABLE_NAME.test(s.table) && s.id) candidates.set(`${s.table}:${s.id}`, s);
  };

  const keys = [number, id].filter((v): v is string => !!v);
  for (const key of keys) {
    for (const column of ["record_no", "record_id"] as const) {
      const { data, error } = await admin.from("audit_trail").select("table_name,record_id,record_no").eq(column, key).limit(2000);
      if (error) return { status: 404, body: { error: "not_found", message: "No trail for that record." } };
      for (const r of (data ?? []) as Array<{ table_name: string | null; record_id: string | null; record_no: string | null }>) {
        if (r.table_name && r.record_id) add({ table: r.table_name, id: r.record_id, number: r.record_no });
      }
    }
  }

  if (number) {
    const so = /^SO-(\d+)$/.exec(number);
    const reads = [
      ...(so ? [sb.from("orders").select("id").eq("so", Number(so[1])).limit(5).then((r) => ({ table: "orders", r }))] : []),
      ...NUMBER_COLUMNS.map(([table, column]) => sb.from(table).select("id").eq(column, number).limit(5).then((r) => ({ table, r }))),
    ];
    for (const { table, r } of await Promise.all(reads)) {
      if (r.error) continue;
      for (const row of (r.data ?? []) as Array<{ id: string | number }>) add({ table, id: String(row.id), number });
    }
  }

  const subjects: Array<Subject & { deleted: boolean }> = [];
  for (const s of [...candidates.values()].slice(0, MAX_SUBJECTS * 3)) {
    if (subjects.length >= MAX_SUBJECTS) break;
    const seen = await sb.from(s.table).select("id").eq("id", s.id).limit(1);
    if (!seen.error && (seen.data?.length ?? 0) > 0) {
      subjects.push({ ...s, deleted: false });
      continue;
    }
    if (!principal) continue;
    const still = await admin.from(s.table).select("id").eq("id", s.id).limit(1);
    if (!still.error && (still.data?.length ?? 0) === 0) subjects.push({ ...s, deleted: true });
  }
  if (subjects.length === 0) return { status: 404, body: { error: "not_found", message: "No record with that number or id that you may see." } };

  const trailOf = (column: "table_name" | "parent_table", idColumn: "record_id" | "parent_id", s: Subject) => {
    let query = admin.from("audit_trail").select(TRAIL_COLUMNS).eq(column, s.table).eq(idColumn, s.id);
    if (q.from) query = query.gte("occurred_at", new Date(q.from).toISOString());
    if (q.to) query = query.lte("occurred_at", new Date(q.to).toISOString());
    return query.order("id").limit(MAX_EVENTS);
  };

  const own: TrailRow[] = [];
  const children: TrailRow[] = [];
  for (const s of subjects) {
    const [mine, theirs] = await Promise.all([
      trailOf("table_name", "record_id", s),
      trailOf("parent_table", "parent_id", s),
    ]);
    own.push(...((mine.data ?? []) as TrailRow[]));
    children.push(...((theirs.data ?? []) as TrailRow[]));
  }

  const childAllowed = new Set<string>();
  const byTable = new Map<string, Set<string>>();
  for (const r of children) {
    if (r.table_name && r.record_id && TABLE_NAME.test(r.table_name)) {
      if (!byTable.has(r.table_name)) byTable.set(r.table_name, new Set());
      byTable.get(r.table_name)!.add(r.record_id);
    }
  }
  for (const [table, idSet] of byTable) {
    const ids = [...idSet];
    const seen = await sb.from(table).select("id").in("id", ids);
    const visible = new Set(seen.error ? [] : ((seen.data ?? []) as Array<{ id: string | number }>).map((r) => String(r.id)));
    for (const v of visible) childAllowed.add(`${table}:${v}`);
    const hidden = ids.filter((v) => !visible.has(v));
    if (hidden.length && !costHidden) {
      const still = await admin.from(table).select("id").in("id", hidden);
      if (!still.error) {
        const present = new Set(((still.data ?? []) as Array<{ id: string | number }>).map((r) => String(r.id)));
        for (const v of hidden) if (!present.has(v)) childAllowed.add(`${table}:${v}`);
      }
    }
  }

  const rows = [...own, ...children.filter((r) => childAllowed.has(`${r.table_name}:${r.record_id}`))]
    .sort((a, b) => a.occurred_at.localeCompare(b.occurred_at));
  const truncated = rows.length > MAX_EVENTS;
  const kept = rows.slice(-MAX_EVENTS);

  const actors = await resolveActorIdentities(sb, kept.map((r) => r.actor_id));
  const behalfIds = [...new Set(kept.map((r) => r.on_behalf_of_id).filter((v): v is string => !!v))];
  const behalfNames = new Map<string, string>();
  if (behalfIds.length) {
    const { data } = await sb.from("salespersons").select("id,name").in("id", behalfIds);
    for (const r of (data ?? []) as Array<{ id: string; name: string | null }>) if (r.name) behalfNames.set(r.id, r.name);
  }

  const events: AuditTrailEvent[] = kept.map((r) => {
    const who = r.actor_id ? actors.get(r.actor_id) : undefined;
    return {
      at: r.occurred_at,
      action: r.action,
      table: r.table_name,
      recordId: r.record_id,
      recordNo: r.record_no,
      who: { id: r.actor_id, name: who?.name ?? null, role: r.actor_role ?? who?.role ?? null, isPerson: who?.isPerson ?? null },
      onBehalfOf: r.on_behalf_of_id ? { id: r.on_behalf_of_id, name: behalfNames.get(r.on_behalf_of_id) ?? null } : null,
      source: r.source,
      changes: changesOf(r, costHidden),
      detail: r.detail,
      route: r.route,
    };
  });

  let legacy: LegacyRow[] = [];
  if (number) {
    const { data } = await admin.from("audit_log").select("occurred_at,role,actor_text,action,ref,dealer_id").eq("ref", number).order("occurred_at").limit(200);
    legacy = ((data ?? []) as Array<{ occurred_at: string; role: string | null; actor_text: string | null; action: string; ref: string | null; dealer_id: string | null }>)
      .filter((r) => !costHidden || (auth.dealerId !== null && r.dealer_id === auth.dealerId))
      .map((r) => ({ at: r.occurred_at, role: r.role, who: r.actor_text, action: r.action, ref: r.ref }));
  }

  return {
    status: 200,
    body: { records: subjects.map((s) => ({ table: s.table, id: s.id, number: s.number, deleted: s.deleted })), events, legacy, truncated },
  };
}
