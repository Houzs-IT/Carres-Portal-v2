import { describe, expect, it } from 'vitest';
import { carresQueueOf, earliestOpenLegByCase, hasBalance, nextStepText, queueWeekLabel, serviceTripQueueOf, weekStart, type QueueInput } from './deliveryQueues';

const today = '2026-12-28'; // Monday
const base: QueueInput = { row_type: 'so', status: 'IN_PRODUCTION', region: 'KL', customer_state: 'Selangor', remaining_qty: 1, delivery_orders: [] };

describe('Carres Delivery Planning queues (Master Delivery tab bars)', () => {
  it('week starts Monday', () => expect(weekStart('2027-01-03')).toBe('2026-12-28'));
  it('stock ready, no Logistic ETA, Cust. ETA passed → Urgent', () =>
    expect(carresQueueOf({ ...base, stock_status: 'READY', customer_delivery_date: '2026-12-01' }, today)).toBe('URGENT'));
  it('stock ready, no Logistic ETA, Cust. ETA later → To Book', () =>
    expect(carresQueueOf({ ...base, stock_status: 'READY', customer_delivery_date: '2027-01-08' }, today)).toBe('TO_BOOK'));
  it('Logistic ETA this week / next week / later', () => {
    expect(carresQueueOf({ ...base, stock_status: 'READY', amended_delivery_date: '2027-01-02' }, today)).toBe('THIS_WEEK');
    expect(carresQueueOf({ ...base, amended_delivery_date: '2027-01-08' }, today)).toBe('NEXT_WEEK');
    expect(carresQueueOf({ ...base, amended_delivery_date: '2027-01-14' }, today)).toBe('LATER');
  });
  it('Logistic ETA passed and not shipped → Urgent (follow up)', () =>
    expect(carresQueueOf({ ...base, amended_delivery_date: '2026-12-24' }, today)).toBe('URGENT'));
  it('outstation with no Logistic ETA', () =>
    expect(carresQueueOf({ ...base, region: 'NORTH', customer_state: 'Pulau Pinang', stock_status: 'READY', customer_delivery_date: '2027-01-20' }, today)).toBe('OUTSTATION'));
  it('waiting stock by Stock ETA week, or no ETA', () => {
    const w = { ...base, stock_status: 'PENDING', customer_delivery_date: '2027-02-20', stockEta: '2027-01-05' };
    expect(carresQueueOf(w, today)).toBe('WAITING_STOCK');
    expect(queueWeekLabel(w, 'WAITING_STOCK')).toBe('Week 4 Jan – 10 Jan');
    expect(carresQueueOf({ ...w, stockEta: null }, today)).toBe('WAITING_NO_ETA');
  });
  it('not ready, no Stock ETA, Cust. ETA within 10 days → Urgent', () =>
    expect(carresQueueOf({ ...base, stock_status: 'PENDING', customer_delivery_date: '2027-01-02' }, today)).toBe('URGENT'));
  it('shipped is not delivered: loaded DO → In Transit even when all quantity has left', () => {
    expect(carresQueueOf({ ...base, delivery_orders: [{ status: 'LOADED' }] }, today)).toBe('IN_TRANSIT');
    expect(carresQueueOf({ ...base, remaining_qty: 0, delivery_orders: [{ status: 'LOADED' }] }, today)).toBe('IN_TRANSIT');
  });
  it('delivered DO waits for Operations check; only a checked one is Delivery Completed', () => {
    const d = { ...base, remaining_qty: 0, delivery_orders: [{ status: 'DELIVERED' }], has_pod: true };
    expect(carresQueueOf(d, today)).toBe('TO_VERIFY');
    expect(carresQueueOf({ ...d, delivery_verified: true }, today)).toBe('COMPLETED');
  });
  it('partial delivery keeps the order open in its working queue', () =>
    expect(carresQueueOf({ ...base, remaining_qty: 1, delivered_qty: 1, delivery_orders: [{ status: 'DELIVERED' }], stock_status: 'READY', customer_delivery_date: '2027-01-08' }, today)).toBe('TO_BOOK'));
  it('service / manual rows and cancelled orders are not in the queues', () => {
    expect(carresQueueOf({ ...base, row_type: 'assr' }, today)).toBeNull();
    expect(carresQueueOf({ ...base, status: 'CANCELLED' }, today)).toBeNull();
  });
});

describe('Service Trips (Master Service Trip tab)', () => {
  const rows = [
    { assr_id: 9, job_kind: 'customer_pickup', delivery_state: 'PENDING_SCHEDULE', amended_delivery_date: null },
    { assr_id: 9, job_kind: 'inspection', delivery_state: 'PENDING_SCHEDULE', amended_delivery_date: '2027-01-04' },
    { assr_id: 9, job_kind: 'delivery', delivery_state: 'PENDING_SCHEDULE', amended_delivery_date: null },
  ];
  const open = earliestOpenLegByCase(rows);
  const q = (i: number) => serviceTripQueueOf(rows[i]!, today, (open.get(9) ?? Infinity) < ({ customer_pickup: 1, inspection: 2, delivery: 3 } as Record<string, number>)[rows[i]!.job_kind]!);
  it('trip 1 needs a date; trips 2 and 3 wait for it, even with a date', () => {
    expect(q(0)).toBe('TRIP_NEED_DATE');
    expect(q(1)).toBe('TRIP_WAITING');
    expect(q(2)).toBe('TRIP_WAITING');
  });
  it('date passed and not done → Follow up; delivered → Done', () => {
    expect(serviceTripQueueOf({ amended_delivery_date: '2026-12-20' }, today, false)).toBe('TRIP_FOLLOW_UP');
    expect(serviceTripQueueOf({ delivery_state: 'DELIVERED' }, today, true)).toBe('TRIP_DONE');
  });
});

describe('one delivery lifecycle (28 Dec 2026)', () => {
  const base: QueueInput = { row_type: 'so', status: 'CONFIRMED', stock_status: 'READY', customer_delivery_date: '2026-12-01', remaining_qty: 2 };
  it('an old record marked delivered with no DO waits in Check delivery, never Urgent or Completed', () => {
    expect(carresQueueOf({ ...base, delivery_state: 'DELIVERED' }, today)).toBe('RECONCILE');
    expect(carresQueueOf({ ...base, shipout_date: '2026-11-30' }, today)).toBe('RECONCILE');
  });
  it('a part delivery is never completed', () => {
    expect(carresQueueOf({ ...base, remaining_qty: 1, delivered_qty: 1, has_pod: true, delivery_orders: [{ status: 'DELIVERED' }] }, today)).not.toMatch(/COMPLETED|TO_VERIFY/);
  });
  it('delivered in full without a signed DO → No signed DO; with it → To Check', () => {
    expect(carresQueueOf({ ...base, remaining_qty: 0, delivery_orders: [{ status: 'DELIVERED' }], has_pod: false }, today)).toBe('NO_POD');
    expect(carresQueueOf({ ...base, remaining_qty: 0, delivery_orders: [{ status: 'DELIVERED' }], has_pod: true }, today)).toBe('TO_VERIFY');
  });
  it('local areas come from Settings', () => {
    const o: QueueInput = { ...base, stock_status: 'PENDING', customer_delivery_date: '2027-03-01', customer_state: 'PERAK', stockEta: null };
    expect(carresQueueOf(o, today, 10, ['KUALA LUMPUR'])).toBe('OUTSTATION');
    expect(carresQueueOf(o, today, 10, ['KUALA LUMPUR', 'PERAK'])).toBe('WAITING_NO_ETA');
  });
  it('Next Step names the real problem and the money', () => {
    expect(nextStepText({ ...base, balance_sen: 5000 }, 'URGENT', today)).toMatch(/Stock ready.*Book logistic · Collect RM50.00/);
    expect(nextStepText({ ...base, balance_sen: null }, 'TO_BOOK', today)).toMatch(/Payment not checked/);
  });
});

describe('order with no amount', () => {
  it('is never shown as paid', () => {
    const o: QueueInput = { row_type: 'so', local_total_sen: 0, balance_sen: 0 };
    expect(hasBalance(o)).toBe(true);
    expect(nextStepText(o, 'TO_BOOK', today)).toMatch(/Order has no amount/);
  });
});
