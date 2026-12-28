import { describe, expect, it } from 'vitest';
import { carresQueueOf, queueWeekLabel, weekStart, type QueueInput } from './deliveryQueues';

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
