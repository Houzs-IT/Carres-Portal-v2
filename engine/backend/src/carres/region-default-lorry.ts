// Carres: a delivery region can have a default lorry, and every order in that region starts with it (owner, 11 Dec
// 2026: "Delivery region 我要可以 set default transport 的车牌，然后全部 default 给那个人，我再自己更改").
//
// The default is kept per region CODE in scm.carres_region_default_lorry (engine migration 2027). The fill writes it
// as the order's planned lorry, with the lorry's usual driver and helper (scm.lorries.usual_driver_id / helper_id) (scm.carres_so_crew_plan, the same row Delivery Planning's crew picker writes, which a
// database trigger moves onto the delivery order when one is opened). It touches only an order that:
//   · is live (not draft, cancelled, delivered or closed) and has no live delivery order,
//   · has no plan row yet (a lorry, driver or helper someone already picked is never touched), and
//   · was never filled before (scm.carres_so_lorry_defaulted): a lorry staff change or clear afterwards is not put back.
// An order belongs to its PRIMARY region, the first region its customer state maps to, as on the board
// (lib/delivery-board-so-rows.ts primaryRegion over lib/delivery-board-regions.ts stateToRegionsFromConfig).
//
// It runs when a default is saved (for every order already in the region) and on the 15-minute schedule (for new
// orders). Each run is one transaction.
import { Hono } from 'hono';
import type { Env, Variables } from '../scm/env';
import { regionConfigFromRows, stateToRegionsFromConfig, type RegionRow, type StateRegionRow } from '../scm/lib/delivery-board-regions';
import { dbFor, type Db } from './supplier/db';

type DbEnv = Parameters<typeof dbFor>[0];

export type RegionDefault = { regionCode: string; lorryId: string; plate: string | null };

/** Every region's default lorry, with its plate. */
export async function listRegionDefaults(db: Db): Promise<RegionDefault[]> {
  const rows = await db.query<{ region_code: string; lorry_id: string; plate: string | null }>(
    `SELECT d.region_code, d.lorry_id::text AS lorry_id, l.plate
       FROM scm.carres_region_default_lorry d LEFT JOIN scm.lorries l ON l.id = d.lorry_id
      ORDER BY d.region_code`);
  return rows.map((r) => ({ regionCode: r.region_code, lorryId: r.lorry_id, plate: r.plate ?? null }));
}

/** An order the fill may write, with the region it belongs to. Pure: the board's own region rule, no I/O. */
export function ordersToFill(
  orders: Array<{ doc_no: string; company_id: number | string; customer_state: string | null; customer_country: string | null }>,
  regions: RegionRow[],
  mapping: StateRegionRow[],
  defaults: ReadonlyMap<string, string>,
  only: string | null,
): Array<{ docNo: string; companyId: number; regionCode: string; lorryId: string }> {
  const cfg = regionConfigFromRows(regions, mapping);
  const out: Array<{ docNo: string; companyId: number; regionCode: string; lorryId: string }> = [];
  for (const o of orders) {
    const primary = stateToRegionsFromConfig(cfg, o.customer_state, o.customer_country)[0];
    if (!primary || (only && primary !== only)) continue;
    const lorryId = defaults.get(primary);
    if (!lorryId) continue;
    out.push({ docNo: o.doc_no, companyId: Number(o.company_id), regionCode: primary, lorryId });
  }
  return out;
}

/** Write the region default lorry onto every order that qualifies (see the head of this file). `only` limits the
 *  run to one region code. Returns how many orders were filled. */
export async function fillRegionDefaultLorries(db: Db, only: string | null = null): Promise<number> {
  return db.tx(async (t) => {
    const defaults = await t.query<{ region_code: string; lorry_id: string }>(
      `SELECT region_code, lorry_id::text AS lorry_id FROM scm.carres_region_default_lorry`);
    if (!defaults.length) return 0;
    const [regions, mapping, orders] = await Promise.all([
      t.query<RegionRow>(`SELECT id::text AS id, code, name, active FROM scm.delivery_planning_regions ORDER BY sort_order, code`),
      t.query<StateRegionRow>(`SELECT state_key, region_id::text AS region_id FROM scm.state_delivery_regions ORDER BY created_at, id`),
      t.query<{ doc_no: string; company_id: number; customer_state: string | null; customer_country: string | null }>(
        `SELECT s.doc_no, s.company_id, s.customer_state, s.customer_country
           FROM scm.mfg_sales_orders s
          WHERE upper(s.status::text) NOT IN ('DRAFT', 'CANCELLED', 'DELIVERED', 'CLOSED')
            AND NOT EXISTS (SELECT 1 FROM scm.carres_so_crew_plan p WHERE p.so_doc_no = s.doc_no)
            AND NOT EXISTS (SELECT 1 FROM scm.carres_so_lorry_defaulted f WHERE f.so_doc_no = s.doc_no)
            AND NOT EXISTS (SELECT 1 FROM scm.delivery_orders d WHERE d.so_doc_no = s.doc_no AND upper(coalesce(d.status::text, '')) <> 'CANCELLED')`),
    ]);
    const picks = ordersToFill(orders, regions, mapping, new Map(defaults.map((d) => [d.region_code, d.lorry_id])), only);
    if (!picks.length) return 0;
    const json = JSON.stringify(picks.map((p) => ({ doc_no: p.docNo, company_id: p.companyId, region_code: p.regionCode, lorry_id: p.lorryId })));
    // The same three checks again inside the write, so an order a person picked a crew for a moment ago is skipped.
    const filled = await t.query<{ so_doc_no: string }>(
      `INSERT INTO scm.carres_so_crew_plan (so_doc_no, company_id, lorry_id, driver_1_id, helper_1_id, updated_at)
       SELECT x.doc_no, x.company_id, x.lorry_id, l.usual_driver_id, l.usual_helper_id, now()
         FROM jsonb_to_recordset($1::text::jsonb) AS x(doc_no text, company_id bigint, region_code text, lorry_id uuid)
         LEFT JOIN scm.lorries l ON l.id = x.lorry_id
        WHERE NOT EXISTS (SELECT 1 FROM scm.carres_so_lorry_defaulted f WHERE f.so_doc_no = x.doc_no)
          AND NOT EXISTS (SELECT 1 FROM scm.delivery_orders d WHERE d.so_doc_no = x.doc_no AND upper(coalesce(d.status::text, '')) <> 'CANCELLED')
       ON CONFLICT (so_doc_no) DO NOTHING
       RETURNING so_doc_no`, [json]);
    if (!filled.length) return 0;
    await t.query(
      `INSERT INTO scm.carres_so_lorry_defaulted (so_doc_no, region_code, lorry_id)
       SELECT x.doc_no, x.region_code, x.lorry_id
         FROM jsonb_to_recordset($1::text::jsonb) AS x(doc_no text, company_id bigint, region_code text, lorry_id uuid)
        WHERE x.doc_no IN (SELECT jsonb_array_elements_text($2::text::jsonb))
       ON CONFLICT (so_doc_no) DO NOTHING`, [json, JSON.stringify(filled.map((f) => f.so_doc_no))]);
    return filled.length;
  });
}

/** A new default for a region also moves the orders still carrying the OLD default exactly as it was filled: the
 *  plan's lorry is still the one the fill wrote and no delivery order exists. An order whose lorry someone changed
 *  keeps it; a driver or helper someone changed is kept too, the old lorry's usual ones move to the new lorry's.
 *  Returns how many moved. */
export async function moveUntouchedDefaults(db: Db, code: string, lorryId: string): Promise<number> {
  return db.tx(async (t) => {
    const moved = await t.query<{ so_doc_no: string }>(
      `UPDATE scm.carres_so_crew_plan p
          SET lorry_id = $2::uuid,
              driver_1_id = CASE WHEN p.driver_1_id IS NOT DISTINCT FROM ol.usual_driver_id THEN nl.usual_driver_id ELSE p.driver_1_id END,
              helper_1_id = CASE WHEN p.helper_1_id IS NOT DISTINCT FROM ol.usual_helper_id THEN nl.usual_helper_id ELSE p.helper_1_id END,
              updated_at = now()
         FROM scm.carres_so_lorry_defaulted f
         LEFT JOIN scm.lorries ol ON ol.id = f.lorry_id
         LEFT JOIN scm.lorries nl ON nl.id = $2::uuid
        WHERE f.so_doc_no = p.so_doc_no AND f.region_code = $1 AND p.lorry_id = f.lorry_id AND f.lorry_id <> $2::uuid
          AND NOT EXISTS (SELECT 1 FROM scm.delivery_orders d WHERE d.so_doc_no = p.so_doc_no AND upper(coalesce(d.status::text, '')) <> 'CANCELLED')
       RETURNING p.so_doc_no`, [code, lorryId]);
    if (moved.length) {
      await t.query(`UPDATE scm.carres_so_lorry_defaulted SET lorry_id = $1::uuid WHERE so_doc_no IN (SELECT jsonb_array_elements_text($2::text::jsonb))`,
        [lorryId, JSON.stringify(moved.map((m) => m.so_doc_no))]);
    }
    return moved.length;
  });
}

/** The 15-minute schedule: fill new orders. */
export async function runRegionDefaultLorryFill(env: DbEnv): Promise<{ filled: number }> {
  return { filled: await fillRegionDefaultLorries(dbFor(env)) };
}

export const carresRegionDefaultLorry = new Hono<{ Bindings: Env; Variables: Variables }>();

/* GET /delivery-planning-regions/default-lorries — every region's default lorry. */
carresRegionDefaultLorry.get('/default-lorries', async (c) => {
  try {
    return c.json({ rows: await listRegionDefaults(dbFor(c.env)) });
  } catch (e) {
    return c.json({ error: 'load_failed', reason: String((e as Error).message).slice(0, 200) }, 500);
  }
});

/* PUT /delivery-planning-regions/default-lorries/:code — { lorryId } sets the region's default and fills every order
   already in the region; { lorryId: null } removes the default (orders keep the lorry they have). */
carresRegionDefaultLorry.put('/default-lorries/:code', async (c) => {
  const code = c.req.param('code').trim().toUpperCase();
  let body: { lorryId?: unknown } | null;
  try { body = (await c.req.json()) as typeof body; } catch { return c.json({ error: 'invalid_json' }, 400); }
  const raw = body?.lorryId;
  const lorryId = typeof raw === 'string' && raw.trim() ? raw.trim() : null;
  if (!code || (raw !== null && lorryId === null)) return c.json({ error: 'bad_request', reason: 'Choose a lorry, or none.' }, 400);
  const db = dbFor(c.env);
  try {
    const region = await db.query(`SELECT 1 FROM scm.delivery_planning_regions WHERE upper(code) = $1 LIMIT 1`, [code]);
    if (!region.length) return c.json({ error: 'not_found', reason: 'That region was not found.' }, 404);
    if (!lorryId) {
      await db.query(`DELETE FROM scm.carres_region_default_lorry WHERE region_code = $1`, [code]);
      return c.json({ ok: true, filled: 0 });
    }
    const lorry = await db.query(`SELECT 1 FROM scm.lorries WHERE id::text = $1 LIMIT 1`, [lorryId]);
    if (!lorry.length) return c.json({ error: 'not_found', reason: 'That lorry was not found.' }, 404);
    const userId = (c.get('user') as { id?: string } | null)?.id ?? null;
    await db.query(
      `INSERT INTO scm.carres_region_default_lorry (region_code, lorry_id, updated_at, updated_by)
       VALUES ($1, $2::uuid, now(), $3::uuid)
       ON CONFLICT (region_code) DO UPDATE SET lorry_id = EXCLUDED.lorry_id, updated_at = now(), updated_by = EXCLUDED.updated_by`,
      [code, lorryId, /^[0-9a-f-]{36}$/i.test(String(userId ?? '')) ? userId : null]);
    const moved = await moveUntouchedDefaults(db, code, lorryId);
    return c.json({ ok: true, filled: await fillRegionDefaultLorries(db, code), moved });
  } catch (e) {
    return c.json({ error: 'save_failed', reason: String((e as Error).message).slice(0, 200) }, 500);
  }
});
