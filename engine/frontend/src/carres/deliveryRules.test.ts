import { describe, expect, it } from 'vitest';
import { DEFAULT_CARRES_DELIVERY, orderStorageFee, obligationKeyOf, releaseProblems, rm, storageFee, storageGroupOf } from './deliveryRules';

describe('storage fee (Handbook 24 Dec 2026)', () => {
  it('Sofa, Day 1 = 1 Oct, delivered 25 Oct → 4 days → RM57.14', () => {
    const f = storageFee('2026-10-01', '2026-10-25', 'SOFA');
    expect(f.dayNumber).toBe(25);
    expect(f.chargeDays).toBe(4);
    expect(rm(f.sen)).toBe('RM 57.14');
  });
  it('free and waived days cost nothing (day 21)', () => {
    expect(storageFee('2026-10-01', '2026-10-21', 'MATTRESS_BED').sen).toBe(0);
  });
  it('mattress day 22 is RM150 ÷ 30', () => {
    expect(rm(storageFee('2026-10-01', '2026-10-22', 'MATTRESS_BED').sen)).toBe('RM 5.00');
  });
  it('mattress plus bed frame under one Ref is ONE charge', () => {
    expect(storageGroupOf('Bedframe')).toBe('MATTRESS_BED');
    const f = orderStorageFee('2026-10-01', '2026-10-25', ['Mattress', 'Bedframe', 'Bedframe']);
    expect(rm(f.sen)).toBe('RM 20.00'); // 4 days × RM5.00, not twice
  });
  it('sofa plus mattress is two charges; accessories are free', () => {
    expect(storageGroupOf('Accessory')).toBeNull();
    const f = orderStorageFee('2026-10-01', '2026-10-25', ['Sofa', 'Sofa', 'Mattress', 'Accessory']);
    expect(rm(f.sen)).toBe('RM 77.14'); // Sofa 57.14 + Mattress/Bed Frame 20.00
  });
  it('follows Settings', () => {
    const s = { ...DEFAULT_CARRES_DELIVERY, waiverDays: 0 };
    expect(storageFee('2026-10-01', '2026-10-15', 'SOFA', s).chargeDays).toBe(1);
  });
});

describe('release check before goods leave', () => {
  const ok = { balanceSen: 0, allLinesReady: true, address: '1 Jalan Test', phone: '+60 12' };
  it('nothing blocks a paid, ready order', () => expect(releaseProblems(ok)).toEqual([]));
  it('balance blocks unless the COO released at least that balance', () => {
    expect(releaseProblems({ ...ok, balanceSen: 10000 })).toEqual(['Balance not paid']);
    expect(releaseProblems({ ...ok, balanceSen: 10000, released: { by: 'COO', reason: 'regular customer', balanceSen: 10000, obligationKey: 'K1' }, obligationKey: 'K1' })).toEqual([]);
  });
  it('an old release does not cover a bigger balance later', () => {
    expect(releaseProblems({ ...ok, balanceSen: 15000, released: { by: 'COO', reason: 'x', balanceSen: 10000, obligationKey: 'K1' }, obligationKey: 'K1' })).toEqual(['Balance not paid']);
  });
  it('a COO release never clears stock, address or phone', () => {
    expect(releaseProblems({ ...ok, balanceSen: 5000, released: { by: 'COO', reason: 'x', balanceSen: 5000, obligationKey: 'K1' }, obligationKey: 'K1', allLinesReady: false, phone: '' }))
      .toEqual(['Stock not ready', 'No phone']);
  });
  it('unknown payment or stock blocks; it is never assumed fine', () => {
    expect(releaseProblems({ ...ok, balanceSen: null, allLinesReady: null })).toEqual(['Payment not checked', 'Stock not checked']);
  });
  it('stock, address and phone', () => {
    expect(releaseProblems({ ...ok, allLinesReady: false, address: ' ', phone: null }))
      .toEqual(['Stock not ready', 'No address', 'No phone']);
  });
  it('an old release does not cover a new obligation, even for the same amount', () => {
    const k1 = obligationKeyOf('CR-SO-1', 10000, '2027-01-05', null);
    const k2 = obligationKeyOf('CR-SO-1', 10000, '2027-01-12', null); // date moved
    const rel = { by: 'COO', reason: 'x', balanceSen: 10000, obligationKey: k1 };
    expect(releaseProblems({ ...ok, balanceSen: 10000, released: rel, obligationKey: k1 })).toEqual([]);
    expect(releaseProblems({ ...ok, balanceSen: 10000, released: rel, obligationKey: k2 })).toEqual(['Balance not paid']);
    expect(releaseProblems({ ...ok, balanceSen: 10000, released: { ...rel, obligationKey: null }, obligationKey: k1 })).toEqual(['Balance not paid']);
  });
  it('defaults shown while settings are not saved never release goods', () => {
    expect(releaseProblems({ ...ok, settingsLive: false })).toEqual(['Delivery settings not saved']);
  });
});
