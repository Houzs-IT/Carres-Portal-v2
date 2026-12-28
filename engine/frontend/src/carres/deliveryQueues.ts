// Carres work queues on Delivery Planning — the Master sheet's Delivery tab bars, derived from
// the Portal's own order data (no second list of orders). One order sits in one queue at a time;
// "Payment Outstanding" is a filter across queues, not a queue of its own.
//
// Sheet bars (28 Dec 2026): URGENT · OUTSTATION no Logistic ETA · THIS WEEK · NEXT WEEK · WEEK … ·
// TO BOOK · WAITING STOCK (by Stock ETA week) · WAITING STOCK no Stock ETA · DELIVERED (pick Done).
// The Portal adds the two steps the sheet cannot see: Dispatched / In Transit and Delivery Completed.

export type CarresQueue =
  | 'URGENT' | 'OUTSTATION' | 'THIS_WEEK' | 'NEXT_WEEK' | 'LATER'
  | 'TO_BOOK' | 'WAITING_STOCK' | 'WAITING_NO_ETA'
  | 'IN_TRANSIT' | 'NO_POD' | 'TO_VERIFY' | 'COMPLETED' | 'RECONCILE'
  /* Service Trips (Master "Service Trip" tab): one row per Service Case leg. */
  | 'TRIP_NEED_DATE' | 'TRIP_SCHEDULED' | 'TRIP_FOLLOW_UP' | 'TRIP_WAITING' | 'TRIP_DONE';

export const CARRES_QUEUE_ORDER: CarresQueue[] = [
  'URGENT', 'OUTSTATION', 'THIS_WEEK', 'NEXT_WEEK', 'LATER', 'TO_BOOK',
  'WAITING_STOCK', 'WAITING_NO_ETA', 'IN_TRANSIT', 'NO_POD', 'TO_VERIFY', 'COMPLETED', 'RECONCILE',
  'TRIP_NEED_DATE', 'TRIP_FOLLOW_UP', 'TRIP_SCHEDULED', 'TRIP_WAITING', 'TRIP_DONE',
];

export const CARRES_QUEUE_LABEL: Record<CarresQueue, string> = {
  URGENT: 'Urgent',
  OUTSTATION: 'Outstation · no Logistic ETA',
  THIS_WEEK: 'This Week',
  NEXT_WEEK: 'Next Week',
  LATER: 'Later Weeks',
  TO_BOOK: 'Stock Ready · To Book',
  WAITING_STOCK: 'Waiting Stock',
  WAITING_NO_ETA: 'Waiting Stock · No ETA',
  IN_TRANSIT: 'Dispatched / In Transit',
  NO_POD: 'Delivered · No signed DO',
  TO_VERIFY: 'Delivered · To Check',
  COMPLETED: 'Delivery Completed',
  RECONCILE: 'Old record · Check delivery',
  TRIP_NEED_DATE: 'Service Trip · Need date',
  TRIP_FOLLOW_UP: 'Service Trip · Follow up',
  TRIP_SCHEDULED: 'Service Trip · Scheduled',
  TRIP_WAITING: 'Service Trip · Waiting earlier trip',
  TRIP_DONE: 'Service Trip · Done',
};

/** One plain line under the queue name: what the PIC does next (Primary 5 English). */
export const CARRES_QUEUE_HINT: Record<CarresQueue, string> = {
  URGENT: 'Call the customer or logistic now',
  OUTSTATION: 'Book the outstation logistic',
  THIS_WEEK: 'Logistic date this week',
  NEXT_WEEK: 'Logistic date next week',
  LATER: 'Logistic date after next week',
  TO_BOOK: 'Stock is in. Ask logistic for a date',
  WAITING_STOCK: 'Stock coming. Book logistic early',
  WAITING_NO_ETA: 'Ask supplier for Stock ETA',
  IN_TRANSIT: 'Goods left KLG. Wait for signed DO',
  NO_POD: 'Get the signed DO photo from logistic',
  TO_VERIFY: 'Check the signed DO and photos',
  COMPLETED: 'Done',
  RECONCILE: 'Marked delivered before the Portal, no DO here. Check the DO folder',
  TRIP_NEED_DATE: 'Ask logistic for a date',
  TRIP_FOLLOW_UP: 'Date passed. Done already?',
  TRIP_SCHEDULED: 'Date given by logistic',
  TRIP_WAITING: 'Earlier trip of this case not done yet',
  TRIP_DONE: 'Trip done. Case closes only when the customer says fixed',
};

/** The facts the queue needs (a subset of the Delivery Planning row + the order's Stock ETA). */
export type QueueInput = {
  row_type?: string | null;
  status?: string | null;
  stock_status?: string | null;
  customer_delivery_date?: string | null;
  amend_date_from_customer?: string | null;
  amended_delivery_date?: string | null;
  trip_date?: string | null;
  region?: string | null;
  customer_state?: string | null;
  remaining_qty?: number | null;
  delivered_qty?: number | null;
  has_pod?: boolean | null;
  delivery_orders?: Array<{ status: string }> | null;
  balance_sen?: number | null;
  balance_sen_live?: number | null;
  /** Order amount. An order with no amount (0) has no payment to check: never shown as paid. */
  local_total_sen?: number | null;
  /** Earliest PO date still to land for a line that is not ready (null = no Stock ETA). */
  stockEta?: string | null;
  /** The board's own state and old delivery marks (imported orders carry these without a DO). */
  delivery_state?: string | null;
  shipout_date?: string | null;
  delivered_at?: string | null;
  /** Operations has checked the signed DO (backend field; absent until IT adds it). */
  delivery_verified?: boolean | null;
};

const day = (iso: string | null | undefined) => (iso ? iso.slice(0, 10) : null);
const addDays = (iso: string, n: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
/** Monday of the week that holds `iso` (weeks run Mon – Sun, as in the sheet). */
export function weekStart(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return addDays(iso, -((d.getUTCDay() + 6) % 7));
}

/** Local (Klang Valley) delivery areas — Settings › Delivery & Payment, not hard-coded. These are only the
 *  defaults the page starts from until the saved setting loads. */
export const DEFAULT_LOCAL_AREAS = ['KUALA LUMPUR', 'SELANGOR', 'PUTRAJAYA', 'WILAYAH PERSEKUTUAN', 'KL', 'KLANG VALLEY'];
export const isOutstation = (q: QueueInput, localAreas: readonly string[] = DEFAULT_LOCAL_AREAS) => {
  const areas = localAreas.map((a) => a.trim().toUpperCase()).filter(Boolean);
  const r = (q.region ?? '').trim().toUpperCase();
  if (r && areas.includes(r)) return false;
  const s = (q.customer_state ?? '').trim().toUpperCase();
  if (s) return !areas.some((a) => s === a || s.includes(a));
  return r !== '';
};

const SHIPPED = ['LOADED', 'DISPATCHED', 'IN_TRANSIT'];
const DONE_DO = ['DELIVERED', 'SIGNED', 'INVOICED'];

/** The Logistic ETA: the trip date when on a trip, else the date we confirmed with logistic. */
export const logisticEtaOf = (q: QueueInput) => day(q.trip_date) ?? day(q.amended_delivery_date);
/** Cust. ETA in force: the customer's new date when they asked for one, else the first date. */
export const custEtaOf = (q: QueueInput) => day(q.amend_date_from_customer) ?? day(q.customer_delivery_date);
export const balanceOf = (q: QueueInput) => q.balance_sen_live ?? q.balance_sen ?? null;
/** Goods balance to collect: null (not checked) when it cannot be read or the order has no amount. */
export const goodsBalanceOf = (q: QueueInput) => ((q.local_total_sen ?? 1) <= 0 ? null : balanceOf(q));

/**
 * Which queue an order sits in today. Shipping is never delivery: an order whose DO has left KLG
 * stays "Dispatched / In Transit" until a DO comes back delivered with proof; it is "Delivered ·
 * To Check" until Operations accepts the proof, and only then "Delivery Completed".
 */
export function carresQueueOf(q: QueueInput, today: string, urgentDays = 10, localAreas: readonly string[] = DEFAULT_LOCAL_AREAS): CarresQueue | null {
  if ((q.row_type ?? 'so') !== 'so') return null;
  if (['CANCELLED', 'DRAFT'].includes((q.status ?? '').toUpperCase())) return null;
  const dos = q.delivery_orders ?? [];
  const remaining = q.remaining_qty ?? 1;
  const doneDos = dos.filter((d) => DONE_DO.includes((d.status ?? '').toUpperCase()));
  // Every quantity must be delivered; one delivered DO of a part delivery is never completion.
  if (remaining <= 0 && doneDos.length > 0 && !dos.some((d) => SHIPPED.includes((d.status ?? '').toUpperCase()))) {
    if (!q.has_pod) return 'NO_POD';
    return q.delivery_verified ? 'COMPLETED' : 'TO_VERIFY';
  }
  if (dos.some((d) => SHIPPED.includes((d.status ?? '').toUpperCase()))) return 'IN_TRANSIT';
  if (remaining <= 0 && dos.length > 0) return 'IN_TRANSIT'; // shipped in full but no delivered DO yet
  // Old records: marked delivered or shipped before the Portal but no DO here. Never completed, never urgent —
  // they wait in their own queue until someone checks the DO folder.
  if (dos.length === 0 && ((q.delivery_state ?? '').toUpperCase() === 'DELIVERED' || !!q.delivered_at || !!q.shipout_date)) return 'RECONCILE';

  const ready = (q.stock_status ?? '').toUpperCase() === 'READY';
  const logEta = logisticEtaOf(q);
  const cust = custEtaOf(q);
  if (logEta) {
    if (logEta < today) return 'URGENT'; // logistic date passed and not shipped: follow up
    const w = weekStart(today);
    if (logEta < addDays(w, 7)) return 'THIS_WEEK';
    if (logEta < addDays(w, 14)) return 'NEXT_WEEK';
    return 'LATER';
  }
  if (ready && cust && cust <= addDays(today, 0)) return 'URGENT';
  if (!ready && !q.stockEta && cust && cust <= addDays(today, urgentDays)) return 'URGENT';
  if (isOutstation(q, localAreas)) return 'OUTSTATION';
  if (ready) return 'TO_BOOK';
  return q.stockEta ? 'WAITING_STOCK' : 'WAITING_NO_ETA';
}

/** "Week 11 Jan" style sub-group for the week queues and Waiting Stock (by Stock ETA). */
export function queueWeekLabel(q: QueueInput, queue: CarresQueue | null): string {
  const d = queue === 'WAITING_STOCK' ? day(q.stockEta) : queue === 'LATER' ? logisticEtaOf(q) : null;
  if (!d) return '';
  const w = weekStart(d);
  const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  return `Week ${fmt(w)} – ${fmt(addDays(w, 6))}`;
}

/** Payment Outstanding (a filter across the queues): goods balance owed, a storage fee owed, or the payment
 *  could not be checked. Unknown is shown, never treated as paid. */
export const hasBalance = (q: QueueInput, storageSen = 0) => {
  const b = goodsBalanceOf(q);
  return b == null || b > 0 || storageSen > 0;
};

const rmText = (sen: number) => `RM${(sen / 100).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const fmtDay = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', weekday: 'short', timeZone: 'UTC' });

/** The Next Step cell: what to do and the real problem behind it, in short plain words. */
export function nextStepText(q: QueueInput, queue: CarresQueue | null, today: string, storageSen = 0, urgentDays = 10): string {
  if (!queue) return '';
  const parts: string[] = [];
  if (queue === 'URGENT') {
    const log = logisticEtaOf(q);
    const cust = custEtaOf(q);
    const ready = (q.stock_status ?? '').toUpperCase() === 'READY';
    if (log && log < today) parts.push(`Logistic date ${fmtDay(log)} passed`);
    else if (ready && cust && cust <= today) parts.push(`Stock in, Cust. ETA ${fmtDay(cust)}. Book logistic`);
    else if (!ready && cust && cust < today) parts.push(`Cust. ETA ${fmtDay(cust)} passed, no Stock ETA`);
    else if (!ready && cust) parts.push(`No Stock ETA, Cust. ETA in ${urgentDays} days or less`);
    else parts.push(CARRES_QUEUE_HINT.URGENT);
  } else parts.push(CARRES_QUEUE_HINT[queue]);
  const delivered = q.delivered_qty ?? 0;
  const left = q.remaining_qty ?? 0;
  if (delivered > 0 && left > 0) parts.push(`Part delivered: ${left} left`);
  if (!['COMPLETED', 'RECONCILE'].includes(queue) && (q.row_type ?? 'so') === 'so') {
    const b = goodsBalanceOf(q);
    if (b == null) parts.push((q.local_total_sen ?? 1) <= 0 ? 'No amount' : 'Payment not checked');
    else if (b + storageSen > 0) parts.push(`Collect ${rmText(b + storageSen)}`);
  }
  return parts.join(' · ');
}

/* ── Service Trips ─────────────────────────────────────────────────────────────────────────────
   A Service Case has up to three legs, in this order: customer pickup → inspection → delivery
   (the board's job_kind). A later trip waits until every earlier trip of the same case is done. */
export const TRIP_ORDER: Record<string, number> = { customer_pickup: 1, inspection: 2, delivery: 3 };

export type TripInput = {
  job_kind?: string | null;
  delivery_state?: string | null;
  amended_delivery_date?: string | null;
  trip_date?: string | null;
};

/** The queue of one Service Case leg. `earlierOpen` = an earlier leg of the same case is not done. */
export function serviceTripQueueOf(t: TripInput, today: string, earlierOpen: boolean): CarresQueue {
  if ((t.delivery_state ?? '').toUpperCase() === 'DELIVERED') return 'TRIP_DONE';
  if (earlierOpen) return 'TRIP_WAITING';
  const d = day(t.trip_date) ?? day(t.amended_delivery_date);
  if (!d) return 'TRIP_NEED_DATE';
  return d < today ? 'TRIP_FOLLOW_UP' : 'TRIP_SCHEDULED';
}

/** For each case, the rank of its earliest leg that is not done (Infinity when all are done). */
export function earliestOpenLegByCase(rows: Array<TripInput & { assr_id?: number | null }>): Map<number, number> {
  const m = new Map<number, number>();
  for (const r of rows) {
    if (r.assr_id == null || (r.delivery_state ?? '').toUpperCase() === 'DELIVERED') continue;
    const rank = TRIP_ORDER[r.job_kind ?? ''] ?? 9;
    m.set(r.assr_id, Math.min(m.get(r.assr_id) ?? Infinity, rank));
  }
  return m;
}
