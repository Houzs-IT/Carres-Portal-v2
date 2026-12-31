import { fmtMoneySen } from '../vendor/shared/format';
// Carres delivery rules (Blueprint v1.0 M8 + M9, Operations Handbook 24 Dec 2026).
// One place for the release check before a Delivery Order goes to logistics and for the storage fee.
// The numbers are Settings (Settings › Delivery & Payment); DEFAULT_CARRES_DELIVERY holds the
// Blueprint values and is used until the saved settings load.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authedFetch } from '../vendor/scm/lib/authed-fetch';

/** Handbook 24 Dec 2026: mattress and bed frame under one Ref are ONE chargeable group; sofa is another. */
export type StorageGroup = 'SOFA' | 'MATTRESS_BED';

export type CarresDeliverySettings = {
  /** Balance must be paid this many days before Cust. ETA. */
  payBeforeDays: number;
  /** Storage: days 1..freeDays are free. */
  freeDays: number;
  /** Storage: the next waiverDays are waived (not charged). */
  waiverDays: number;
  /** Storage rate per product group: rm for every periodDays days. */
  storageRates: Record<StorageGroup, { rm: number; periodDays: number }>;
  /** Extend choices a customer may ask for (days). */
  extendChoices: number[];
  /** Who may release a Delivery Order with a balance unpaid. */
  releaseApprover: string;
  /** Urgent = Cust. ETA within this many days (sheet Settings picUrgentDays). */
  urgentDays: number;
  /** Areas that count as local delivery (region codes or states). Anything else is Outstation. */
  localAreas: string[];
  /** Who may approve a storage-fee waiver (M1). */
  waiveApprover: string;
  /** Other charges in RM; 0 means not charged (M4). */
  otherCharges: { staircasePerFloor: number; disposal: number; sameDayCancel: number; failedDelivery: number };
  /** Logistic providers (sheet Settings "Logistic" list + Handbook routes). */
  providers: LogisticProvider[];
};

export type LogisticProvider = {
  name: string;
  /** Where they deliver, plain words (e.g. "Klang Valley", "Penang, Kedah"). */
  area: string;
  /** Days they pick up from KLG. */
  pickupDays: string[];
  /** Working days from pickup to the customer. */
  leadDays: number;
  /** Latest time to book for the next pickup, e.g. "12:00 day before". */
  cutoff: string;
  contact: string;
  active: boolean;
};

export const DEFAULT_CARRES_DELIVERY: CarresDeliverySettings = {
  payBeforeDays: 2,
  freeDays: 14,
  waiverDays: 7,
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
  /* Starting values from the Master sheet Settings (28 Dec 2026) and the Handbook routes; every
     field is edited in Settings, nothing here is fixed in code. */
  providers: [
    { name: 'NETS', area: 'Klang Valley', pickupDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], leadDays: 1, cutoff: '', contact: '', active: true },
    { name: 'AL', area: 'Outstation', pickupDays: [], leadDays: 0, cutoff: '', contact: '', active: true },
    { name: 'TEOW', area: 'Johor', pickupDays: ['Mon', 'Fri'], leadDays: 0, cutoff: '', contact: '', active: true },
    { name: 'TT', area: 'Outstation', pickupDays: ['Wed'], leadDays: 0, cutoff: '', contact: '', active: true },
    { name: 'Houzs PNG', area: 'Penang', pickupDays: [], leadDays: 0, cutoff: '', contact: '', active: true },
    { name: 'Houzs SEL', area: 'Selangor', pickupDays: [], leadDays: 0, cutoff: '', contact: '', active: true },
    { name: 'EU', area: 'East Malaysia', pickupDays: [], leadDays: 0, cutoff: '', contact: '', active: true },
    { name: 'YAW', area: 'Outstation', pickupDays: [], leadDays: 0, cutoff: '', contact: '', active: true },
    { name: 'TSDD', area: 'Klang Valley', pickupDays: [], leadDays: 0, cutoff: '', contact: '', active: true },
    { name: 'Lalamove', area: 'Klang Valley', pickupDays: [], leadDays: 0, cutoff: '', contact: '', active: true },
  ],
};

const DAY = 86_400_000;
const toDay = (iso: string) => Date.parse(`${iso.slice(0, 10)}T00:00:00Z`);

/** Which storage group a line belongs to, from its category text. Accessories are free. */
export function storageGroupOf(category: string | null | undefined): StorageGroup | null {
  const c = (category ?? '').toUpperCase();
  if (c.includes('SOFA')) return 'SOFA';
  if (c.includes('MATTRESS') || c.includes('BED')) return 'MATTRESS_BED';
  return null;
}

/**
 * Storage fee for one product group of one order.
 * Day 1 = original Cust. ETA (or the ready date when Carres caused the delay).
 * Days 1..free are free, the next `waiver` days are waived, every day after is charged
 * at rm ÷ periodDays. Example (Handbook): Sofa, Day 1 = 1 Oct, delivered 25 Oct → 4 days → RM57.14.
 */
export function storageFee(
  day1: string | null | undefined,
  until: string | null | undefined,
  group: StorageGroup | null,
  s: CarresDeliverySettings = DEFAULT_CARRES_DELIVERY,
): { dayNumber: number; chargeDays: number; sen: number } {
  if (!day1 || !until || !group) return { dayNumber: 0, chargeDays: 0, sen: 0 };
  const dayNumber = Math.floor((toDay(until) - toDay(day1)) / DAY) + 1;
  const chargeDays = Math.max(0, dayNumber - s.freeDays - s.waiverDays);
  const rate = s.storageRates[group];
  const sen = rate && rate.periodDays > 0 ? Math.round((chargeDays * rate.rm * 100) / rate.periodDays) : 0;
  return { dayNumber, chargeDays, sen };
}

/** Storage fee for a whole order: one charge per product group present (per Ref). */
export function orderStorageFee(
  day1: string | null | undefined,
  until: string | null | undefined,
  categories: Array<string | null | undefined>,
  s: CarresDeliverySettings = DEFAULT_CARRES_DELIVERY,
): { sen: number; chargeDays: number; dayNumber: number } {
  const groups = new Set(categories.map(storageGroupOf).filter((g): g is StorageGroup => g !== null));
  let sen = 0; let chargeDays = 0; let dayNumber = 0;
  for (const g of groups) {
    const f = storageFee(day1, until, g, s);
    sen += f.sen; chargeDays = Math.max(chargeDays, f.chargeDays); dayNumber = Math.max(dayNumber, f.dayNumber);
  }
  return { sen, chargeDays, dayNumber };
}

export type ReleaseInput = {
  /** null when the balance could not be read: never treated as paid. */
  balanceSen: number | null;
  /** A recorded release by the approver (COO). It covers only the obligation it was given for (same key) and
   *  at most the amount it approved. */
  released?: { by: string; reason: string; balanceSen: number; obligationKey?: string | null } | null;
  /** What the money is owed for now (see obligationKeyOf). A release for another key does not cover it. */
  obligationKey?: string | null;
  /** false while the saved Delivery & Payment settings could not be read: the page may show the defaults,
   *  but nothing is released on them. */
  settingsLive?: boolean;
  /** null when stock could not be read: never treated as ready. */
  allLinesReady: boolean | null;
  address: string | null | undefined;
  phone: string | null | undefined;
};

/**
 * The checks before goods may leave for the customer. Returns the red words that block it;
 * an empty list means it may go. Unknown data always blocks ("… not checked"). A COO release
 * clears only the payment check, and only up to the balance it approved — a bigger balance later
 * needs a new release. It never clears stock, address or phone.
 */
export function releaseProblems(i: ReleaseInput): string[] {
  const out: string[] = [];
  if (i.balanceSen === null || !Number.isFinite(i.balanceSen)) out.push('Payment not checked');
  else if (i.balanceSen > 0 && !releaseCovers(i)) out.push('Balance not paid');
  if (i.settingsLive === false) out.push('Delivery settings not saved');
  if (i.allLinesReady === null) out.push('Stock not checked');
  else if (!i.allLinesReady) out.push('Stock not ready');
  if (!i.address || !i.address.trim()) out.push('No address');
  if (!i.phone || !i.phone.trim()) out.push('No phone');
  return out;
}

/** The obligation a COO release is for: the order, its goods balance and the agreed dates. A new payment,
 *  charge or date gives a new key, so an old release no longer covers it — even for the same amount. */
export const obligationKeyOf = (soDocNo: string, goodsBalanceSen: number | null, custEta: string | null, logisticEta: string | null) =>
  `${soDocNo}|goods:${goodsBalanceSen ?? 'unknown'}|cust:${custEta ?? ''}|logistic:${logisticEta ?? ''}`;

/** A release covers the money now owed only for the same obligation and up to the amount approved. */
export function releaseCovers(i: Pick<ReleaseInput, 'released' | 'obligationKey' | 'balanceSen'>): boolean {
  const r = i.released;
  if (!r || !r.obligationKey || !i.obligationKey || r.obligationKey !== i.obligationKey) return false;
  return i.balanceSen != null && r.balanceSen >= i.balanceSen;
}

/** "RM57.14" */
export const rm = (sen: number) => fmtMoneySen(sen); // the one money look: "RM 57.14"

// ── Saved settings and the COO release (backend: engine/backend/src/scm/routes/carres-delivery.ts) ──

export type CarresDeliverySettingsResponse = {
  canManage: boolean; canRelease: boolean; settings: CarresDeliverySettings; updatedAt: string | null;
  /** true while the backend route is not deployed yet: the Blueprint values are shown and cannot be saved. */
  notLive?: boolean;
};

/** Saved Delivery & Payment settings; falls back to the Blueprint values until the backend is live. */
export const useCarresDeliverySettings = () => useQuery({
  queryKey: ['carres-delivery-settings'],
  queryFn: async (): Promise<CarresDeliverySettingsResponse> => {
    try {
      const r = await authedFetch<CarresDeliverySettingsResponse>('/carres-delivery/settings');
      const rates = { ...DEFAULT_CARRES_DELIVERY.storageRates, ...(r.settings?.storageRates ?? {}) };
      const saved = r.settings as Partial<CarresDeliverySettings> | undefined;
      return { ...r, settings: { ...DEFAULT_CARRES_DELIVERY, ...saved, localAreas: saved?.localAreas?.length ? saved.localAreas : DEFAULT_CARRES_DELIVERY.localAreas, providers: saved?.providers?.length ? saved.providers : DEFAULT_CARRES_DELIVERY.providers, storageRates: { SOFA: rates.SOFA, MATTRESS_BED: rates.MATTRESS_BED }, otherCharges: { ...DEFAULT_CARRES_DELIVERY.otherCharges, ...(saved?.otherCharges ?? {}) } } };
    } catch {
      return { canManage: false, canRelease: false, settings: DEFAULT_CARRES_DELIVERY, updatedAt: null, notLive: true };
    }
  },
  staleTime: 60_000,
});

export const useSaveCarresDeliverySettings = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (s: CarresDeliverySettings) =>
      authedFetch('/carres-delivery/settings', { method: 'PUT', body: JSON.stringify(s), headers: { 'Content-Type': 'application/json' } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['carres-delivery-settings'] }),
  });
};

export type DeliveryRelease = { balance_sen: number; reason: string; released_by: string | null; released_at: string; obligation_key?: string | null };

/** The latest COO release of a Sales Order (null when none, or while the backend is not live). */
export const useDeliveryRelease = (soDocNo: string | null | undefined) => useQuery({
  queryKey: ['carres-delivery-release', soDocNo ?? ''],
  enabled: !!soDocNo,
  queryFn: async () => {
    try {
      return (await authedFetch<{ release: DeliveryRelease | null }>(`/carres-delivery/release/${encodeURIComponent(soDocNo ?? '')}`)).release;
    } catch { return null; }
  },
  staleTime: 30_000,
});

export const useRecordDeliveryRelease = (soDocNo: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (b: { reason: string; balanceSen: number; obligationKey: string }) =>
      authedFetch(`/carres-delivery/release/${encodeURIComponent(soDocNo)}`, { method: 'POST', body: JSON.stringify(b), headers: { 'Content-Type': 'application/json' } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['carres-delivery-release', soDocNo] }),
  });
};
