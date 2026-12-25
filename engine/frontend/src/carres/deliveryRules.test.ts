import { describe, expect, it } from 'vitest';
import { DEFAULT_CARRES_DELIVERY, orderStorageFee, releaseProblems, rm, storageFee, storageGroupOf } from './deliveryRules';

describe('storage fee (Handbook 24 Dec 2026)', () => {
  it('Sofa, Day 1 = 1 Oct, delivered 25 Oct → 4 days → RM57.14', () => {
    const f = storageFee('2026-10-01', '2026-10-25', 'SOFA');
    expect(f.dayNumber).toBe(25);
    expect(f.chargeDays).toBe(4);
    expect(rm(f.sen)).toBe('RM57.14');
  });
  it('free and waived days cost nothing (day 21)', () => {
    expect(storageFee('2026-10-01', '2026-10-21', 'MATTRESS').sen).toBe(0);
  });
  it('mattress day 22 is RM150 ÷ 30', () => {
    expect(rm(storageFee('2026-10-01', '2026-10-22', 'MATTRESS').sen)).toBe('RM5.00');
  });
  it('accessories are free; one charge per product group', () => {
    expect(storageGroupOf('Accessory')).toBeNull();
    const f = orderStorageFee('2026-10-01', '2026-10-25', ['Sofa', 'Sofa', 'Mattress', 'Accessory']);
    // Sofa 57.14 + Mattress 4 × 5.00 = 77.14
    expect(rm(f.sen)).toBe('RM77.14');
  });
  it('follows Settings', () => {
    const s = { ...DEFAULT_CARRES_DELIVERY, waiverDays: 0 };
    expect(storageFee('2026-10-01', '2026-10-15', 'SOFA', s).chargeDays).toBe(1);
  });
});

describe('release check before a DO goes to logistics', () => {
  const ok = { balanceSen: 0, allLinesReady: true, address: '1 Jalan Test', phone: '+60 12' };
  it('nothing blocks a paid, ready order', () => expect(releaseProblems(ok)).toEqual([]));
  it('balance blocks unless released by the approver', () => {
    expect(releaseProblems({ ...ok, balanceSen: 10000 })).toEqual(['Balance not paid']);
    expect(releaseProblems({ ...ok, balanceSen: 10000, released: { by: 'COO', reason: 'regular customer' } })).toEqual([]);
  });
  it('stock, address and phone', () => {
    expect(releaseProblems({ ...ok, allLinesReady: false, address: ' ', phone: null }))
      .toEqual(['Stock not ready', 'No address', 'No phone']);
  });
});
