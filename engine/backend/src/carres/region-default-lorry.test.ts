import { describe, expect, it } from 'vitest';
import { ordersToFill } from './region-default-lorry';

// The board's own region rule decides which region's default an order takes (owner, 11 Dec 2026).
const regions = [
  { id: 'r-kl', code: 'KL', name: 'KL/SEL', active: true },
  { id: 'r-north', code: 'NORTHERN', name: 'Northern', active: true },
  { id: 'r-south', code: 'SOUTHERN', name: 'Southern', active: true },
];
const mapping = [
  { state_key: 'Selangor', region_id: 'r-kl' },
  { state_key: 'Penang', region_id: 'r-north' },
  // A state can sit under two regions; the first one is its primary, as on the board.
  { state_key: 'Johor', region_id: 'r-south' },
  { state_key: 'Johor', region_id: 'r-kl' },
];
const order = (doc_no: string, customer_state: string | null) => ({ doc_no, company_id: '1', customer_state, customer_country: 'Malaysia' });

describe('a region default lorry fills the orders of that region', () => {
  const defaults = new Map([['KL', 'lorry-kl'], ['SOUTHERN', 'lorry-south']]);

  it('each order takes the default of its primary region', () => {
    const out = ordersToFill([order('SO-1', 'Selangor'), order('SO-2', 'Johor')], regions, mapping, defaults, null);
    expect(out).toEqual([
      { docNo: 'SO-1', companyId: 1, regionCode: 'KL', lorryId: 'lorry-kl' },
      { docNo: 'SO-2', companyId: 1, regionCode: 'SOUTHERN', lorryId: 'lorry-south' },
    ]);
  });

  it('a region with no default leaves its orders alone', () => {
    expect(ordersToFill([order('SO-3', 'Penang')], regions, mapping, defaults, null)).toEqual([]);
  });

  it('a save for one region fills only that region', () => {
    const out = ordersToFill([order('SO-1', 'Selangor'), order('SO-2', 'Johor')], regions, mapping, defaults, 'SOUTHERN');
    expect(out.map((o) => o.docNo)).toEqual(['SO-2']);
  });

  it('state names match however they are written, as on the board', () => {
    expect(ordersToFill([order('SO-4', 'SELANGOR')], regions, mapping, defaults, null).map((o) => o.lorryId)).toEqual(['lorry-kl']);
  });
});
