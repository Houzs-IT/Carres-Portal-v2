// Carres: the Delivery Order opens by itself 2 days before the delivery date (owner, 11 Dec 2026).
// The window rule, and the REAL SO -> DO door run through the automatic opener's system context (the fake PostgREST
// client of scm/routes/delivery-orders-mfg.two-address-lines.test.ts).
import { describe, expect, it } from 'vitest';
import { addDays, inAutoDoWindow, systemContext, SYSTEM_STAFF_ID } from './auto-do';
import { createDoFromSoLinesHandler } from '../scm/routes/delivery-orders-mfg';
import type { Env } from '../types';

describe('the 2-day window', () => {
  const today = '2026-12-11';
  it('opens from 2 days before the delivery date up to the day itself', () => {
    expect(inAutoDoWindow('2026-12-13', today)).toBe(true); // 2 days before
    expect(inAutoDoWindow('2026-12-12', today)).toBe(true); // a last-minute date
    expect(inAutoDoWindow('2026-12-11', today)).toBe(true); // today
  });
  it('waits for a later date, leaves a past date and no date alone', () => {
    expect(inAutoDoWindow('2026-12-14', today)).toBe(false);
    expect(inAutoDoWindow('2026-12-10', today)).toBe(false);
    expect(inAutoDoWindow(null, today)).toBe(false);
  });
  it('counts across a month and a year', () => {
    expect(addDays('2026-12-30', 2)).toBe('2027-01-01');
    expect(addDays('2027-02-27', 2)).toBe('2027-03-01');
  });
});

type Row = Record<string, unknown>;
function fakeSb(tables: Record<string, Row[]>, captured: Partial<Record<string, Row[]>>) {
  let minted = 0;
  const mk = (table: string) => {
    const state = { rows: [...(tables[table] ?? [])], single: false };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- the chainable PostgREST fake has no static shape by design
    const proxy: any = new Proxy({}, {
      get(_t, prop) {
        if (prop === 'then') {
          const result = state.single
            ? { data: state.rows[0] ?? null, error: null, count: state.rows.length }
            : { data: state.rows, error: null, count: state.rows.length };
          return (onF: (v: unknown) => unknown, onR?: (e: unknown) => unknown) => Promise.resolve(result).then(onF, onR);
        }
        if (prop === 'eq') return (col: string, val: unknown) => { state.rows = state.rows.filter((r) => r[col] === val); return proxy; };
        if (prop === 'in') return (col: string, vals: unknown[]) => { state.rows = state.rows.filter((r) => vals.includes(r[col])); return proxy; };
        if (prop === 'is') return (col: string, val: unknown) => { if (val === null) state.rows = state.rows.filter((r) => r[col] == null); return proxy; };
        if (prop === 'range') return (from: number, to: number) => { state.rows = state.rows.slice(from, to + 1); return proxy; };
        if (prop === 'limit') return (n: number) => { state.rows = state.rows.slice(0, n); return proxy; };
        if (prop === 'maybeSingle' || prop === 'single') return () => { state.single = true; return proxy; };
        if (prop === 'insert') return (payload: Row | Row[]) => {
          const rows = (Array.isArray(payload) ? payload : [payload]).map((r) => ({ id: `${table}-${++minted}`, ...r }));
          (captured[table] ??= []).push(...rows);
          state.rows = rows;
          return proxy;
        };
        return (..._args: unknown[]) => proxy;
      },
    });
    return proxy;
  };
  return {
    from: (table: string) => mk(table),
    rpc: () => Promise.resolve({ data: null, error: { code: 'PGRST202', message: 'Could not find the function in this harness' } }),
  };
}

const SO_DOC = 'CR-SO-2612-001';
const soLine: Row = {
  id: 'soi-1', doc_no: SO_DOC, company_id: 1, item_code: 'MATT-1', item_group: 'MATTRESS',
  description: 'Mattress', description2: null, uom: 'UNIT', qty: 1,
  unit_price_sen: 10000, unit_cost_sen: 0, discount_sen: 0, variants: {},
  cancelled: false, warehouse_id: 'wh-kl', photo_urls: [], debtor_code: 'C001', debtor_name: 'Customer One',
};
const soHeader: Row = {
  doc_no: SO_DOC, company_id: 1, status: 'CONFIRMED', on_hold: false, debtor_code: 'C001', debtor_name: 'Customer One',
  address1: 'No 1', address2: null, customer_delivery_date: '2026-12-20', amended_delivery_date: '2026-12-13',
};

/* The harness has no warehouse stock and no readiness rows, so it waives those two gates and lands a draft: what this
   pins is the context the opener builds, and the DO date it passes. The live opener passes neither waiver. */
async function open(extra: Row): Promise<{ status: number; header?: Row; items: Row[] }> {
  const captured: Partial<Record<string, Row[]>> = {};
  const sb = fakeSb({
    mfg_sales_order_items: [soLine], mfg_sales_orders: [soHeader],
    delivery_orders: [], delivery_order_items: [], delivery_return_items: [], delivery_returns: [],
    warehouses: [], mfg_products: [], purchase_orders: [], purchase_order_items: [],
  }, captured);
  const { c } = systemContext({} as Env, sb, [{ id: 1, code: 'HOUZS', name: 'Carres' }], 1, {
    picks: [{ soItemId: 'soi-1', qty: 1 }], asDraft: true, confirmShortStock: true, confirmNotReady: true, ...extra,
  });
  const res = await createDoFromSoLinesHandler(c) as Response;
  return { status: res.status, header: captured.delivery_orders?.[0], items: captured.delivery_order_items ?? [] };
}

describe('the opener runs the real Delivery Order door as the system staff row', () => {
  it('opens the Delivery Order dated on the delivery date the board shows', async () => {
    const out = await open({ doDate: '2026-12-13' });
    expect(out.status).toBe(201);
    expect(out.header?.created_by).toBe(SYSTEM_STAFF_ID);
    expect(out.header?.company_id).toBe(1);
    expect(out.header?.do_date).toBe('2026-12-13');
    expect(out.header?.expected_delivery_at).toBe('2026-12-13');
    expect(out.header?.customer_delivery_date).toBe('2026-12-20'); // the customer's own date is never overwritten
    expect(out.items[0]?.line_delivery_date).toBe('2026-12-13');
  });
  it('a Delivery Order a person opens keeps the dates it had before', async () => {
    const out = await open({});
    expect(out.status).toBe(201);
    expect(out.header?.do_date).toBe('2026-12-20');
    expect(out.items[0]?.line_delivery_date).toBe('2026-12-20');
  });
});

describe('the stored refusal', () => {
  it('keeps the door code first, then its sentence', async () => {
    const { refusalText } = await import('./auto-do');
    expect(refusalText('short_stock', 'Stock not enough for 1 line.')).toBe('short_stock: Stock not enough for 1 line.');
    expect(refusalText('items_not_ready', undefined)).toBe('items_not_ready');
    expect(refusalText('x', 'y'.repeat(400))).toHaveLength(300);
  });
});
