// ----------------------------------------------------------------------------
// /ops-pic — the Operations PIC of a Sales Order (owner Jess, 21-22 Dec 2026;
// CARRES Operations Handbook 24 Dec 2026).
//
// One Operations PIC per order: the Operation person who follows it to delivery and
// after-sales. New orders are shared the way the Settings tab in Carres Master shares
// them (lib/operations-pic.ts). Settings live on Team › Departments › Operation:
// each person's share of 100, the urgent days, leave days, PO Duty and SO Entry & GRN
// by month.
//
// WHO MAY CHANGE WHAT: reading is open to every SCM caller. Changing the settings,
// an order's PIC or handing orders over needs `scm.ops_pic.manage`, which only the
// Owner holds through `*` (Handbook: "Only Jess can change the PIC").
// Every change of an order's PIC writes scm.ops_pic_history.
// ----------------------------------------------------------------------------
import { Hono } from 'hono';
import { z } from 'zod';
import { supabaseAuth } from '../middleware/auth';
import { requireActiveCompanyId, scopeToCompanyId } from '../lib/companyScope';
import { paginateAll } from '../lib/paginate-all';
import { hasHouzsPerm } from '../lib/houzs-perms';
import { isUrgentOrder, nextDutyMonth, pickOperationsPic, PIC_WINDOW } from '../lib/operations-pic';
import type { Env, Variables } from '../env';

export const opsPic = new Hono<{ Bindings: Env; Variables: Variables }>();
opsPic.use('*', supabaseAuth);

export const OPS_PIC_MANAGE = 'scm.ops_pic.manage';
/** Orders that are finished: no follow-up work, not counted as open. */
const DONE = ['CLOSED', 'CANCELLED', 'DELIVERED', 'INVOICED'];
/** Orders a handover never moves: nothing left to follow. */
const GONE = ['CLOSED', 'CANCELLED'];
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const ISO_MONTH = /^\d{4}-\d{2}-01$/;

type Sb = Variables['supabase'];
type Row = Record<string, unknown>;

/** Today in Malaysia, YYYY-MM-DD. */
export function todayMyt(): string {
  return new Date(Date.now() + 8 * 3_600_000).toISOString().slice(0, 10);
}

/** The Operation department's people as scm.staff rows: users whose department (or position's department) is Operation.
    Users live in the engine's own users table, read through c.env.DB the way routes/staff.ts reads them. */
async function operationStaff(c: { env: Env; get: (k: 'supabase') => Sb }): Promise<Array<{ staffId: string; name: string }>> {
  let userIds: number[] = [];
  try {
    const res = await c.env.DB.prepare(
      `SELECT u.id AS user_id
         FROM users u
         LEFT JOIN positions p    ON p.id = u.position_id
         LEFT JOIN departments pd ON pd.id = p.department_id
         LEFT JOIN departments d  ON d.id = u.department_id
        WHERE lower(COALESCE(d.name, pd.name, '')) = 'operation' AND u.status <> 'disabled'`,
    ).all<{ user_id: number | string }>();
    userIds = (res.results ?? []).map((r) => Number(r.user_id)).filter((n) => Number.isInteger(n));
  } catch {
    return [];
  }
  if (userIds.length === 0) return [];
  const { data: staff } = await c.get('supabase').from('staff').select('id, name').in('user_id', userIds).eq('active', true);
  return ((staff ?? []) as Row[]).map((s) => ({ staffId: String(s.id), name: String(s.name ?? '') }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

async function settingsRow(sb: Sb, companyId: number): Promise<{ urgentDays: number }> {
  const { data } = await sb.from('ops_pic_settings').select('urgent_days').eq('company_id', companyId).maybeSingle();
  return { urgentDays: Number((data as Row | null)?.urgent_days ?? 10) };
}

/**
 * The Operations PIC for a NEW order, or null ("Not assigned"). Used by the Sales
 * Order create door and by GET /ops-pic/suggest, so the form shows the same person
 * the save will stamp.
 */
export async function suggestOperationsPic(sb: Sb, companyId: number, custEta: string | null): Promise<string | null> {
  const today = todayMyt();
  const [{ urgentDays }, shares, leave, recent] = await Promise.all([
    settingsRow(sb, companyId),
    sb.from('ops_pic_share').select('staff_id, share').eq('company_id', companyId),
    sb.from('ops_pic_leave').select('staff_id').eq('company_id', companyId).eq('leave_date', today),
    sb.from('ops_pic_history').select('to_staff_id, reason').eq('company_id', companyId)
      .in('how', ['auto', 'new_order']).order('changed_at', { ascending: false }).limit(PIC_WINDOW * 2),
  ]);
  const away = new Set(((leave.data ?? []) as Row[]).map((r) => String(r.staff_id)));
  const candidates = ((shares.data ?? []) as Row[]).map((r) => ({
    staffId: String(r.staff_id), share: Number(r.share ?? 0), onLeave: away.has(String(r.staff_id)),
  }));
  const picks = ((recent.data ?? []) as Row[]).filter((r) => r.to_staff_id)
    .map((r) => ({ staffId: String(r.to_staff_id), urgent: r.reason === 'urgent' }));
  return pickOperationsPic(candidates, picks, isUrgentOrder(custEta, today, urgentDays));
}

/** Stamp a new order's PIC and its history row. `chosen` = picked on the form (Jess), else the rule. */
export async function stampNewOrderPic(
  sb: Sb, companyId: number, docNo: string, custEta: string | null, chosen: string | null, actor: string | null,
): Promise<void> {
  const { urgentDays } = await settingsRow(sb, companyId);
  const urgent = isUrgentOrder(custEta, todayMyt(), urgentDays);
  const staffId = chosen ?? await suggestOperationsPic(sb, companyId, custEta);
  if (!staffId) return;
  await sb.from('mfg_sales_orders').update({ operations_pic_id: staffId }).eq('doc_no', docNo);
  await sb.from('ops_pic_history').insert({
    company_id: companyId, doc_no: docNo, from_staff_id: null, to_staff_id: staffId,
    how: chosen ? 'new_order' : 'auto', reason: urgent ? 'urgent' : 'normal', changed_by: actor,
  });
}

// GET /ops-pic/settings — everything Team › Departments › Operation shows.
opsPic.get('/settings', async (c) => {
  const co = requireActiveCompanyId(c);
  if (!co.ok) return c.json(co.refusal, 409);
  const sb = c.get('supabase');
  const [people, s, shares, leave, duty, open] = await Promise.all([
    operationStaff(c),
    settingsRow(sb, co.companyId),
    sb.from('ops_pic_share').select('staff_id, share').eq('company_id', co.companyId),
    sb.from('ops_pic_leave').select('id, staff_id, leave_date').eq('company_id', co.companyId)
      .gte('leave_date', todayMyt()).order('leave_date'),
    sb.from('ops_duty_month').select('month, po_duty_staff_id, grn_duty_staff_id').eq('company_id', co.companyId)
      .order('month'),
    paginateAll<{ operations_pic_id: string | null }>((from, to) => scopeToCompanyId(
      sb.from('mfg_sales_orders').select('operations_pic_id').not('operations_pic_id', 'is', null)
        .not('status', 'in', `(${DONE.join(',')})`).order('doc_no').range(from, to), co.companyId)),
  ]);
  const shareOf = new Map(((shares.data ?? []) as Row[]).map((r) => [String(r.staff_id), Number(r.share ?? 0)]));
  const openOf = new Map<string, number>();
  for (const r of open.data ?? []) if (r.operations_pic_id) openOf.set(r.operations_pic_id, (openOf.get(r.operations_pic_id) ?? 0) + 1);
  const nameOf = new Map(people.map((p) => [p.staffId, p.name]));

  // The table always shows this month and the next two; a missing month is the next person in turn.
  const rows = ((duty.data ?? []) as Row[]).map((r) => ({
    month: String(r.month).slice(0, 10),
    poStaffId: (r.po_duty_staff_id as string | null) ?? null,
    grnStaffId: (r.grn_duty_staff_id as string | null) ?? null,
    filledBySystem: false,
  }));
  const order = people.map((p) => p.staffId);
  const first = `${todayMyt().slice(0, 7)}-01`;
  for (let i = 0; i < 3; i++) {
    const d = new Date(`${first}T00:00:00Z`); d.setUTCMonth(d.getUTCMonth() + i);
    const m = d.toISOString().slice(0, 10);
    if (rows.some((r) => r.month === m)) continue;
    const before = rows.filter((r) => r.month < m).at(-1) ?? null;
    const next = nextDutyMonth(order, before ? { po: before.poStaffId, grn: before.grnStaffId } : null);
    rows.push({ month: m, poStaffId: next.po, grnStaffId: next.grn, filledBySystem: true });
    rows.sort((a, b) => a.month.localeCompare(b.month));
  }

  return c.json({
    canManage: hasHouzsPerm(c, OPS_PIC_MANAGE),
    urgentDays: s.urgentDays,
    people: people.map((p) => ({ ...p, share: shareOf.get(p.staffId) ?? 0, openOrders: openOf.get(p.staffId) ?? 0 })),
    leave: ((leave.data ?? []) as Row[]).map((r) => ({
      id: String(r.id), staffId: String(r.staff_id), name: nameOf.get(String(r.staff_id)) ?? null,
      date: String(r.leave_date).slice(0, 10),
    })),
    duty: rows.filter((r) => r.month >= first),
  });
});

const settingsSchema = z.object({
  urgentDays: z.number().int().min(0).max(90),
  shares: z.array(z.object({ staffId: z.string().uuid(), share: z.number().int().min(0).max(100) })).max(50),
  duty: z.array(z.object({
    month: z.string().regex(ISO_MONTH),
    poStaffId: z.string().uuid().nullable(),
    grnStaffId: z.string().uuid().nullable(),
  })).max(24),
});

// PUT /ops-pic/settings — shares, urgent days and the duty months, saved together.
opsPic.put('/settings', async (c) => {
  if (!hasHouzsPerm(c, OPS_PIC_MANAGE)) return c.json({ error: 'forbidden' }, 403);
  const co = requireActiveCompanyId(c);
  if (!co.ok) return c.json(co.refusal, 409);
  const parsed = settingsSchema.safeParse(await c.req.json().catch(() => null));
  if (!parsed.success) return c.json({ error: 'invalid', reason: parsed.error.message }, 400);
  const sb = c.get('supabase');
  const by = (c.get('user') as { id?: string } | null)?.id ?? null;
  const now = new Date().toISOString();
  const { urgentDays, shares, duty } = parsed.data;
  const a = await sb.from('ops_pic_settings').upsert({ company_id: co.companyId, urgent_days: urgentDays, updated_at: now, updated_by: by });
  if (a.error) return c.json({ error: 'save_failed', reason: a.error.message }, 500);
  if (shares.length) {
    const b = await sb.from('ops_pic_share').upsert(shares.map((s) => ({
      company_id: co.companyId, staff_id: s.staffId, share: s.share, updated_at: now, updated_by: by,
    })));
    if (b.error) return c.json({ error: 'save_failed', reason: b.error.message }, 500);
  }
  if (duty.length) {
    const d = await sb.from('ops_duty_month').upsert(duty.map((m) => ({
      company_id: co.companyId, month: m.month, po_duty_staff_id: m.poStaffId, grn_duty_staff_id: m.grnStaffId,
      updated_at: now, updated_by: by,
    })));
    if (d.error) return c.json({ error: 'save_failed', reason: d.error.message }, 500);
  }
  return c.json({ ok: true });
});

// POST /ops-pic/leave { staffId, date } · DELETE /ops-pic/leave/:id
opsPic.post('/leave', async (c) => {
  if (!hasHouzsPerm(c, OPS_PIC_MANAGE)) return c.json({ error: 'forbidden' }, 403);
  const co = requireActiveCompanyId(c);
  if (!co.ok) return c.json(co.refusal, 409);
  const body = z.object({ staffId: z.string().uuid(), date: z.string().regex(ISO_DATE) })
    .safeParse(await c.req.json().catch(() => null));
  if (!body.success) return c.json({ error: 'invalid' }, 400);
  const { error } = await c.get('supabase').from('ops_pic_leave').upsert({
    company_id: co.companyId, staff_id: body.data.staffId, leave_date: body.data.date,
    created_by: (c.get('user') as { id?: string } | null)?.id ?? null,
  }, { onConflict: 'company_id,staff_id,leave_date' });
  if (error) return c.json({ error: 'save_failed', reason: error.message }, 500);
  return c.json({ ok: true });
});

opsPic.delete('/leave/:id', async (c) => {
  if (!hasHouzsPerm(c, OPS_PIC_MANAGE)) return c.json({ error: 'forbidden' }, 403);
  const co = requireActiveCompanyId(c);
  if (!co.ok) return c.json(co.refusal, 409);
  const { error } = await c.get('supabase').from('ops_pic_leave').delete()
    .eq('id', c.req.param('id')).eq('company_id', co.companyId);
  if (error) return c.json({ error: 'save_failed', reason: error.message }, 500);
  return c.json({ ok: true });
});

// GET /ops-pic/suggest?custEta=YYYY-MM-DD — who the New Sales Order form shows.
opsPic.get('/suggest', async (c) => {
  const co = requireActiveCompanyId(c);
  if (!co.ok) return c.json(co.refusal, 409);
  const eta = c.req.query('custEta');
  const staffId = await suggestOperationsPic(c.get('supabase'), co.companyId, eta && ISO_DATE.test(eta) ? eta : null);
  return c.json({ staffId });
});

// POST /ops-pic/set { docNo, staffId, reason } — Jess changes one order's PIC.
opsPic.post('/set', async (c) => {
  if (!hasHouzsPerm(c, OPS_PIC_MANAGE)) return c.json({ error: 'forbidden' }, 403);
  const co = requireActiveCompanyId(c);
  if (!co.ok) return c.json(co.refusal, 409);
  const body = z.object({ docNo: z.string().min(1), staffId: z.string().uuid(), reason: z.string().max(300).optional() })
    .safeParse(await c.req.json().catch(() => null));
  if (!body.success) return c.json({ error: 'invalid' }, 400);
  const sb = c.get('supabase');
  const { data: so, error } = await scopeToCompanyId(
    sb.from('mfg_sales_orders').select('operations_pic_id').eq('doc_no', body.data.docNo), co.companyId).maybeSingle();
  if (error) return c.json({ error: 'load_failed', reason: error.message }, 500);
  if (!so) return c.json({ error: 'not_found' }, 404);
  const from = ((so as Row).operations_pic_id as string | null) ?? null;
  if (from === body.data.staffId) return c.json({ ok: true, unchanged: true });
  const u = await sb.from('mfg_sales_orders').update({ operations_pic_id: body.data.staffId }).eq('doc_no', body.data.docNo);
  if (u.error) return c.json({ error: 'save_failed', reason: u.error.message }, 500);
  await sb.from('ops_pic_history').insert({
    company_id: co.companyId, doc_no: body.data.docNo, from_staff_id: from, to_staff_id: body.data.staffId,
    how: 'change', reason: body.data.reason ?? null, changed_by: (c.get('user') as { id?: string } | null)?.id ?? null,
  });
  return c.json({ ok: true });
});

// GET /ops-pic/by-docs?docNos=A,B — each listed order's Operations PIC (the Sales Orders list asks once per page,
// like its MRP enrichment, so the list's view needs no new column).
opsPic.get('/by-docs', async (c) => {
  const co = requireActiveCompanyId(c);
  if (!co.ok) return c.json(co.refusal, 409);
  const docs = (c.req.query('docNos') ?? '').split(',').map((d) => d.trim()).filter(Boolean).slice(0, 500);
  if (docs.length === 0) return c.json({ pic: {}, names: {} });
  const { data, error } = await scopeToCompanyId(
    c.get('supabase').from('mfg_sales_orders').select('doc_no, operations_pic_id').in('doc_no', docs), co.companyId);
  if (error) return c.json({ error: 'load_failed', reason: error.message }, 500);
  const pic: Record<string, string | null> = {};
  for (const r of (data ?? []) as Row[]) pic[String(r.doc_no)] = (r.operations_pic_id as string | null) ?? null;
  // Carres (owner 2026-12-23): the names too, so every page that follows a Sales Order (Delivery Orders,
  // Invoices, Purchase Orders, Goods Received, Returns, Payments) shows the same person without its own lookup.
  const ids = [...new Set(Object.values(pic).filter((v): v is string => !!v))];
  const names: Record<string, string> = {};
  if (ids.length > 0) {
    const { data: staff } = await c.get('supabase').from('staff').select('id, name').in('id', ids);
    for (const s of (staff ?? []) as Row[]) names[String(s.id)] = String(s.name ?? '');
  }
  return c.json({ pic, names });
});

// GET /ops-pic/history/:docNo — who followed this order, and when it changed.
opsPic.get('/history/:docNo', async (c) => {
  const { data, error } = await c.get('supabase').from('ops_pic_history')
    .select('from_staff_id, to_staff_id, how, reason, changed_at').eq('doc_no', c.req.param('docNo'))
    .order('changed_at', { ascending: false }).limit(50);
  if (error) return c.json({ error: 'load_failed', reason: error.message }, 500);
  return c.json({ history: data ?? [] });
});

// POST /ops-pic/handover { fromStaffId, toStaffId, reason } — every unfinished order
// of a person who leaves moves to one person (Disable account in Team › Directory).
opsPic.post('/handover', async (c) => {
  if (!hasHouzsPerm(c, OPS_PIC_MANAGE)) return c.json({ error: 'forbidden' }, 403);
  const co = requireActiveCompanyId(c);
  if (!co.ok) return c.json(co.refusal, 409);
  const body = z.object({ fromStaffId: z.string().uuid(), toStaffId: z.string().uuid(), reason: z.string().max(300).optional() })
    .safeParse(await c.req.json().catch(() => null));
  if (!body.success || body.data.fromStaffId === body.data.toStaffId) return c.json({ error: 'invalid' }, 400);
  const sb = c.get('supabase');
  const { data, error } = await paginateAll<{ doc_no: string }>((from, to) => scopeToCompanyId(
    sb.from('mfg_sales_orders').select('doc_no').eq('operations_pic_id', body.data.fromStaffId)
      .not('status', 'in', `(${GONE.join(',')})`).order('doc_no').range(from, to), co.companyId));
  if (error) return c.json({ error: 'load_failed', reason: error.message }, 500);
  const docs = (data ?? []).map((r) => r.doc_no);
  if (docs.length === 0) return c.json({ ok: true, moved: 0 });
  const u = await sb.from('mfg_sales_orders').update({ operations_pic_id: body.data.toStaffId })
    .in('doc_no', docs).eq('operations_pic_id', body.data.fromStaffId);
  if (u.error) return c.json({ error: 'save_failed', reason: u.error.message }, 500);
  const by = (c.get('user') as { id?: string } | null)?.id ?? null;
  await sb.from('ops_pic_history').insert(docs.map((doc_no) => ({
    company_id: co.companyId, doc_no, from_staff_id: body.data.fromStaffId, to_staff_id: body.data.toStaffId,
    how: 'handover', reason: body.data.reason ?? null, changed_by: by,
  })));
  return c.json({ ok: true, moved: docs.length });
});

// GET /ops-pic/open-count/:staffId — open orders a person still follows (shown before Disable account).
opsPic.get('/open-count/:staffId', async (c) => {
  const co = requireActiveCompanyId(c);
  if (!co.ok) return c.json(co.refusal, 409);
  const { count, error } = await scopeToCompanyId(
    c.get('supabase').from('mfg_sales_orders').select('doc_no', { count: 'exact', head: true })
      .eq('operations_pic_id', c.req.param('staffId')).not('status', 'in', `(${GONE.join(',')})`), co.companyId);
  if (error) return c.json({ error: 'load_failed', reason: error.message }, 500);
  return c.json({ open: count ?? 0 });
});
