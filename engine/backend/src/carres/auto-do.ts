// Carres only (not part of Houzs's code): the Delivery Order opens by itself (owner, 11 Dec 2026).
//
//   · 2 days before the delivery date the Delivery Order is opened, and its DO date IS the delivery date;
//   · a delivery date set (or confirmed) inside those 2 days opens it at once.
//
// The delivery date is the one Delivery Planning shows: the amended date, else the customer's date.
//
// It opens the Delivery Order through the SAME door a person uses on Delivery Planning (POST
// /delivery-orders/from-sos, createDoFromSoLinesHandler), as the engine's SYSTEM staff row, so every rule of that door
// still decides: the order must be confirmed, the goods ready, the stock there, a sofa set whole and from one batch.
// It never passes "ship anyway": a refusal leaves the order waiting, and the next run (every 15 minutes) tries again.
//
// What it leaves to people, on purpose:
//   · an order that already has a Delivery Order (a part already sent, or one opened by hand);
//   · a Delivery Order it opened and a person then cancelled, for the same delivery date
//     (a new delivery date may open one again);
//   · a delivery date already past.
import { Hono } from "hono";
import type { Env } from "../types";
import type { Env as ScmEnv, Variables } from "../scm/env";
import { getSupabaseService } from "../db/supabase";
import { dbFor, type Db } from "./supplier/db";
import { todayMyt } from "../scm/lib/my-time";
import { soDeliverableRemaining } from "../scm/lib/so-deliverable-remaining";
import { createDoFromSoLinesHandler } from "../scm/routes/delivery-orders-mfg";

/** The engine's built-in system staff row (carres-db migration 0004). */
export const SYSTEM_STAFF_ID = "00000000-0000-4000-8000-000000000001";
/** How many days before the delivery date the Delivery Order opens. */
export const AUTO_DO_LEAD_DAYS = 2;

export function addDays(ymd: string, days: number): string {
  const d = new Date(`${ymd}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** True when a Delivery Order for this delivery date should be open by today. */
export function inAutoDoWindow(deliveryDate: string | null, today: string): boolean {
  if (!deliveryDate) return false;
  return deliveryDate >= today && deliveryDate <= addDays(today, AUTO_DO_LEAD_DAYS);
}

type Candidate = { doc_no: string; company_id: number | null; delivery_date: string };

/** Orders whose Delivery Order should open now. `only` narrows to one order (the date-save trigger). */
export async function dueOrders(db: Db, today: string, only?: string): Promise<Candidate[]> {
  return db.query<Candidate>(
    `SELECT s.doc_no, s.company_id::int AS company_id,
            COALESCE(s.amended_delivery_date, s.customer_delivery_date)::text AS delivery_date
       FROM scm.mfg_sales_orders s
      WHERE upper(s.status::text) NOT IN ('DRAFT', 'CANCELLED', 'DELIVERED', 'CLOSED', 'ON_HOLD')
        AND upper(coalesce(s.delivery_state::text, '')) <> 'DELIVERED'
        AND COALESCE(s.amended_delivery_date, s.customer_delivery_date) BETWEEN $1::date AND $2::date
        AND ($3::text IS NULL OR s.doc_no = $3::text)
        AND NOT EXISTS (SELECT 1 FROM scm.delivery_orders d
                         WHERE d.so_doc_no = s.doc_no AND upper(coalesce(d.status::text, '')) <> 'CANCELLED')
        AND NOT EXISTS (SELECT 1 FROM scm.carres_auto_do a
                         WHERE a.so_doc_no = s.doc_no AND a.result = 'opened'
                           AND a.delivery_date = COALESCE(s.amended_delivery_date, s.customer_delivery_date))
      -- Never tried first, then the one tried longest ago: orders left waiting take turns instead of starving the rest.
      ORDER BY (SELECT a.tried_at FROM scm.carres_auto_do a WHERE a.so_doc_no = s.doc_no) ASC NULLS FIRST, 3, 1
      LIMIT 40`,
    [today, addDays(today, AUTO_DO_LEAD_DAYS), only ?? null],
  );
}

/** Hold the order for this run. False when another run holds it (claimed in the last 5 minutes). */
export async function claim(db: Db, docNo: string, date: string): Promise<boolean> {
  const rows = await db.query(
    `INSERT INTO scm.carres_auto_do (so_doc_no, delivery_date, result, tried_at)
          VALUES ($1, $2::date, 'opening', now())
     ON CONFLICT (so_doc_no) DO UPDATE SET delivery_date = EXCLUDED.delivery_date, result = 'opening', tried_at = now()
           WHERE scm.carres_auto_do.result <> 'opening' OR scm.carres_auto_do.tried_at < now() - interval '5 minutes'
     RETURNING so_doc_no`,
    [docNo, date],
  );
  return rows.length > 0;
}

export async function settle(
  db: Db, docNo: string,
  out: { result: "opened" | "waiting"; reason?: string | null; doId?: string | null; doNumber?: string | null },
): Promise<void> {
  await db.query(
    `UPDATE scm.carres_auto_do SET result = $2, reason = $3, do_id = $4::uuid, do_number = $5, tried_at = now()
      WHERE so_doc_no = $1`,
    [docNo, out.result, out.reason ?? null, out.doId ?? null, out.doNumber ?? null],
  );
}

type CompanyRow = { id: number; code: string; name: string };
type DoDoorContext = Parameters<typeof createDoFromSoLinesHandler>[0];

/** A Hono-shaped context for running the Delivery Order door off a request (the same shape as
 *  scm/lib/ai-read-jobs.ts headlessContext), signed in as the SYSTEM staff row of the order's company. */
export function systemContext(env: Env, sb: unknown, companies: CompanyRow[], companyId: number | null, body: unknown) {
  const waits: Promise<unknown>[] = [];
  const store = new Map<string, unknown>([
    ["supabase", sb],
    ["user", { id: SYSTEM_STAFF_ID, email: null, user_metadata: { name: "Carres (automatic)" } }],
    ["houzsUser", { id: null, name: "Carres (automatic)", email: null, permissions_set: new Set<string>() }],
    ["companies", companies],
    ["allowedCompanyIds", companies.map((co) => co.id)],
  ]);
  if (companyId != null) {
    store.set("companyId", companyId);
    store.set("companyCode", companies.find((co) => co.id === companyId)?.code);
  }
  const c = {
    env,
    get: (k: string) => store.get(k),
    set: (k: string, v: unknown) => { store.set(k, v); },
    header: () => undefined,
    req: {
      json: async () => JSON.parse(JSON.stringify(body)),
      query: () => undefined,
      param: () => undefined,
      header: () => undefined,
    },
    json: (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { "content-type": "application/json" } }),
    executionCtx: { waitUntil: (p: Promise<unknown>) => { waits.push(p); } },
  };
  // The handler reads only what is built above (get / env / header / req.json / json / executionCtx).
  return { c: c as unknown as DoDoorContext, settle: () => Promise.allSettled(waits) };
}

export type AutoDoOutcome = { docNo: string; result: "opened" | "waiting" | "busy"; reason?: string; doNumber?: string };

/** Open the Delivery Orders that are due. `only` = one Sales Order (called right after its date is saved). */
export async function runAutoDo(env: Env, only?: string): Promise<AutoDoOutcome[]> {
  const db = dbFor(env);
  const today = todayMyt();
  const due = await dueOrders(db, today, only);
  if (due.length === 0) return [];
  const sb = getSupabaseService(env);
  const companies = await db.query<CompanyRow>(`SELECT id::int AS id, code, name FROM public.companies ORDER BY id`);
  const out: AutoDoOutcome[] = [];

  for (const so of due) {
    if (!(await claim(db, so.doc_no, so.delivery_date))) { out.push({ docNo: so.doc_no, result: "busy" }); continue; }
    try {
      const remaining = await soDeliverableRemaining(sb, [so.doc_no]);
      const picks = [...remaining.values()]
        .filter((l) => l.docNo === so.doc_no && l.remaining > 0)
        .map((l) => ({ soItemId: l.soItemId, qty: l.remaining }));
      if (picks.length === 0) {
        await settle(db, so.doc_no, { result: "waiting", reason: "nothing_to_deliver" });
        out.push({ docNo: so.doc_no, result: "waiting", reason: "nothing_to_deliver" });
        continue;
      }
      const { c, settle: drain } = systemContext(env, sb, companies, so.company_id, { picks, doDate: so.delivery_date });
      const res = await createDoFromSoLinesHandler(c) as Response;
      await drain();
      const body = await res.json().catch(() => ({})) as { id?: string; doNumber?: string; error?: string; message?: string };
      if (res.status === 201 && body.id) {
        await settle(db, so.doc_no, { result: "opened", doId: body.id, doNumber: body.doNumber ?? null });
        out.push({ docNo: so.doc_no, result: "opened", doNumber: body.doNumber });
      } else {
        // The door's own code, then its own sentence (which names the items): shown on Delivery Planning.
        const reason = refusalText(body.error ?? `http_${res.status}`, body.message);
        await settle(db, so.doc_no, { result: "waiting", reason });
        out.push({ docNo: so.doc_no, result: "waiting", reason });
        if (res.status >= 500) console.warn(`[auto-do] ${so.doc_no}: ${res.status} ${reason} ${String(body.message ?? "").slice(0, 160)}`);
      }
    } catch (e) {
      const reason = refusalText("error", String((e as Error).message));
      await settle(db, so.doc_no, { result: "waiting", reason }).catch(() => undefined);
      out.push({ docNo: so.doc_no, result: "waiting", reason });
      console.warn(`[auto-do] ${so.doc_no}: ${reason}`);
    }
  }
  return out;
}

/** The date-save trigger: a delivery date saved inside the 2 days opens the Delivery Order now, not at the next run.
 *  Never throws: the date is already saved, and the 15-minute run is the safety net. */
export async function openAutoDoNow(env: Env, docNo: string): Promise<void> {
  try {
    await runAutoDo(env, docNo);
  } catch (e) {
    console.warn(`[auto-do] date-save trigger ${docNo}: ${String((e as Error).message).slice(0, 160)}`);
  }
}

/** `code: sentence`, as stored in scm.carres_auto_do.reason. */
export function refusalText(code: unknown, message?: unknown): string {
  const c = String(code ?? "error").slice(0, 60);
  const m = typeof message === "string" ? message.trim() : "";
  return (m ? `${c}: ${m}` : c).slice(0, 300);
}

export type AutoDoWaiting = { soDocNo: string; customer: string | null; deliveryDate: string; reason: string | null; triedAt: string };

/** Orders the job tried for their current delivery date and could not open yet. Shown on Delivery Planning so a person
 *  can see why (and fix it, or open the Delivery Order by hand). Gone once a Delivery Order exists or the date moves. */
export async function listAutoDoWaiting(db: Db, today: string): Promise<AutoDoWaiting[]> {
  const rows = await db.query<{ so_doc_no: string; debtor_name: string | null; delivery_date: string; reason: string | null; tried_at: string }>(
    `SELECT a.so_doc_no, s.debtor_name, a.delivery_date::text AS delivery_date, a.reason,
            to_char(a.tried_at AT TIME ZONE 'Asia/Kuala_Lumpur', 'YYYY-MM-DD"T"HH24:MI') AS tried_at
       FROM scm.carres_auto_do a
       JOIN scm.mfg_sales_orders s ON s.doc_no = a.so_doc_no
      WHERE a.result = 'waiting'
        AND a.delivery_date = COALESCE(s.amended_delivery_date, s.customer_delivery_date)
        AND a.delivery_date >= $1::date
        AND upper(s.status::text) NOT IN ('DRAFT', 'CANCELLED', 'DELIVERED', 'CLOSED', 'ON_HOLD')
        AND NOT EXISTS (SELECT 1 FROM scm.delivery_orders d
                         WHERE d.so_doc_no = a.so_doc_no AND upper(coalesce(d.status::text, '')) <> 'CANCELLED')
      ORDER BY a.delivery_date, a.so_doc_no
      LIMIT 100`,
    [today],
  );
  return rows.map((r) => ({ soDocNo: r.so_doc_no, customer: r.debtor_name, deliveryDate: r.delivery_date, reason: r.reason, triedAt: r.tried_at }));
}

/** GET /scm/delivery-planning/auto-do-waiting (behind the Delivery Planning guard, scm/index.ts). */
export const carresAutoDo = new Hono<{ Bindings: ScmEnv; Variables: Variables }>();
carresAutoDo.get("/auto-do-waiting", async (c) => c.json({ rows: await listAutoDoWaiting(dbFor(c.env), todayMyt()) }));
