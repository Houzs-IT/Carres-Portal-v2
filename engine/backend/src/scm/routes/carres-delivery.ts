// ----------------------------------------------------------------------------
// /carres-delivery — Delivery & Payment settings and the COO delivery release
// (CARRES Portal Master Blueprint v1.0 M8 + M9; Operations Handbook 24 Dec 2026).
//
// GET  /settings          → saved settings merged over the Blueprint defaults
// PUT  /settings          → save (needs scm.carres_delivery.manage; Owner holds it through `*`)
// GET  /release/:soDocNo  → the latest release of that Sales Order, or null
// POST /release/:soDocNo  → record a release {reason, balanceSen} (needs scm.carres_delivery.release,
//                           given to the COO; the Owner holds it through `*`)
//
// The hand-over block itself (a DO may not go to logistics while balance > 0 and no release)
// belongs in the DO status change; this route only stores the facts it needs.
// Table: migrations-pg/20261225T2000_scm_carres_delivery_settings.sql
// ----------------------------------------------------------------------------
import { Hono } from 'hono';
import { z } from 'zod';
import { supabaseAuth } from '../middleware/auth';
import { requireActiveCompanyId } from '../lib/companyScope';
import { hasHouzsPerm } from '../lib/houzs-perms';
import type { Env, Variables } from '../env';

export const carresDelivery = new Hono<{ Bindings: Env; Variables: Variables }>();
carresDelivery.use('*', supabaseAuth);

export const CARRES_DELIVERY_MANAGE = 'scm.carres_delivery.manage';
export const CARRES_DELIVERY_RELEASE = 'scm.carres_delivery.release';

/** Keep in step with engine/frontend/src/carres/deliveryRules.ts DEFAULT_CARRES_DELIVERY. */
export const DEFAULT_SETTINGS = {
  payBeforeDays: 2,
  freeDays: 14,
  waiverDays: 7,
  // Handbook 24 Dec 2026: mattress and bed frame under one Ref are ONE chargeable group.
  storageRates: {
    SOFA: { rm: 200, periodDays: 14 },
    MATTRESS_BED: { rm: 150, periodDays: 30 },
  },
  extendChoices: [7, 14, 21],
  releaseApprover: 'COO',
  waiveApprover: 'COO',
  otherCharges: { staircasePerFloor: 0, disposal: 0, sameDayCancel: 0, failedDelivery: 0 },
  urgentDays: 10,
  localAreas: ['KUALA LUMPUR', 'SELANGOR', 'PUTRAJAYA', 'WILAYAH PERSEKUTUAN', 'KL', 'KLANG VALLEY'],
  /* Starting list; the frontend default (deliveryRules.ts) carries the same names. */
  providers: [] as Array<{ name: string; area: string; pickupDays: string[]; leadDays: number; cutoff: string; contact: string; active: boolean }>,
};

const rate = z.object({ rm: z.number().min(0).max(100000), periodDays: z.number().int().min(1).max(365) });
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
export const settingsSchema = z.object({
  payBeforeDays: z.number().int().min(0).max(30),
  freeDays: z.number().int().min(0).max(365),
  waiverDays: z.number().int().min(0).max(365),
  storageRates: z.object({ SOFA: rate, MATTRESS_BED: rate }),
  extendChoices: z.array(z.number().int().min(1).max(365)).max(10),
  releaseApprover: z.string().min(1).max(60),
  urgentDays: z.number().int().min(0).max(60),
  localAreas: z.array(z.string().trim().min(1).max(60)).max(60).default([]),
  /* M1/M4 (29 Dec 2026): who approves a storage-fee waiver, and the other charges (RM, 0 = not charged). */
  waiveApprover: z.string().min(1).max(60).default('COO'),
  otherCharges: z.object({
    staircasePerFloor: z.number().min(0).max(100000), disposal: z.number().min(0).max(100000),
    sameDayCancel: z.number().min(0).max(100000), failedDelivery: z.number().min(0).max(100000),
  }).default({ staircasePerFloor: 0, disposal: 0, sameDayCancel: 0, failedDelivery: 0 }),
  providers: z.array(z.object({
    name: z.string().trim().min(1).max(40), area: z.string().max(80), pickupDays: z.array(z.enum(DAYS)).max(7),
    leadDays: z.number().int().min(0).max(60), cutoff: z.string().max(60), contact: z.string().max(120), active: z.boolean(),
  })).max(40),
});

carresDelivery.get('/settings', async (c) => {
  const co = requireActiveCompanyId(c);
  if (!co.ok) return c.json(co.refusal, 409);
  const { data, error } = await c.get('supabase').from('carres_delivery_settings')
    .select('settings, updated_at').eq('company_id', co.companyId).maybeSingle();
  if (error) return c.json({ error: 'read_failed', reason: error.message }, 500);
  const saved = (data?.settings ?? {}) as Partial<typeof DEFAULT_SETTINGS>;
  return c.json({
    canManage: hasHouzsPerm(c, CARRES_DELIVERY_MANAGE),
    canRelease: hasHouzsPerm(c, CARRES_DELIVERY_RELEASE),
    settings: { ...DEFAULT_SETTINGS, ...saved, storageRates: { ...DEFAULT_SETTINGS.storageRates, ...(saved.storageRates ?? {}) } },
    updatedAt: data?.updated_at ?? null,
  });
});

carresDelivery.put('/settings', async (c) => {
  if (!hasHouzsPerm(c, CARRES_DELIVERY_MANAGE)) return c.json({ error: 'forbidden' }, 403);
  const co = requireActiveCompanyId(c);
  if (!co.ok) return c.json(co.refusal, 409);
  const parsed = settingsSchema.safeParse(await c.req.json().catch(() => null));
  if (!parsed.success) return c.json({ error: 'invalid', reason: parsed.error.message }, 400);
  const by = (c.get('user') as { id?: string } | null)?.id ?? null;
  const { error } = await c.get('supabase').from('carres_delivery_settings').upsert({
    company_id: co.companyId, settings: parsed.data, updated_at: new Date().toISOString(), updated_by: by,
  });
  if (error) return c.json({ error: 'save_failed', reason: error.message }, 500);
  await c.get('supabase').from('carres_delivery_settings_history').insert({ company_id: co.companyId, settings: parsed.data, saved_by: by });
  return c.json({ ok: true });
});

carresDelivery.get('/settings/history', async (c) => {
  const co = requireActiveCompanyId(c);
  if (!co.ok) return c.json(co.refusal, 409);
  const { data, error } = await c.get('supabase').from('carres_delivery_settings_history')
    .select('settings, saved_by, saved_at').eq('company_id', co.companyId).order('saved_at', { ascending: false }).limit(50);
  if (error) return c.json({ error: 'read_failed', reason: error.message }, 500);
  return c.json({ history: data ?? [] });
});

carresDelivery.get('/release/:soDocNo', async (c) => {
  const co = requireActiveCompanyId(c);
  if (!co.ok) return c.json(co.refusal, 409);
  const { data, error } = await c.get('supabase').from('carres_delivery_release')
    .select('balance_sen, reason, released_by, released_at, obligation_key').eq('company_id', co.companyId)
    .eq('so_doc_no', c.req.param('soDocNo')).order('released_at', { ascending: false }).limit(1).maybeSingle();
  if (error) return c.json({ error: 'read_failed', reason: error.message }, 500);
  return c.json({ release: data ?? null });
});

const releaseSchema = z.object({ reason: z.string().trim().min(3).max(500), balanceSen: z.number().int().min(0), obligationKey: z.string().trim().min(3).max(300) });

carresDelivery.post('/release/:soDocNo', async (c) => {
  if (!hasHouzsPerm(c, CARRES_DELIVERY_RELEASE)) return c.json({ error: 'forbidden' }, 403);
  const co = requireActiveCompanyId(c);
  if (!co.ok) return c.json(co.refusal, 409);
  const parsed = releaseSchema.safeParse(await c.req.json().catch(() => null));
  if (!parsed.success) return c.json({ error: 'invalid', reason: parsed.error.message }, 400);
  const by = (c.get('user') as { id?: string } | null)?.id ?? null;
  const { error } = await c.get('supabase').from('carres_delivery_release').insert({
    company_id: co.companyId, so_doc_no: c.req.param('soDocNo'), balance_sen: parsed.data.balanceSen,
    reason: parsed.data.reason, released_by: by, obligation_key: parsed.data.obligationKey,
  });
  if (error) return c.json({ error: 'save_failed', reason: error.message }, 500);
  return c.json({ ok: true });
});
