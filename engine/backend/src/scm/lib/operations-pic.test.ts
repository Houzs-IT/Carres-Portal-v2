import { describe, expect, test } from 'vitest';
import { isUrgentOrder, nextDutyMonth, pickOperationsPic } from './operations-pic';

const A = 'alia', Y = 'yijun';

describe('pickOperationsPic — the Carres Master share rule (owner 22 Dec 2026)', () => {
  test('50 / 50 alternates', () => {
    const c = [{ staffId: A, share: 50, onLeave: false }, { staffId: Y, share: 50, onLeave: false }];
    const recent: { staffId: string; urgent: boolean }[] = [];
    const got: string[] = [];
    for (let i = 0; i < 6; i++) {
      const p = pickOperationsPic(c, recent, false)!;
      got.push(p);
      recent.unshift({ staffId: p, urgent: false });
    }
    expect(got.filter((x) => x === A)).toHaveLength(3);
    expect(got.filter((x) => x === Y)).toHaveLength(3);
  });

  test('75 / 25 gives about three for one', () => {
    const c = [{ staffId: A, share: 75, onLeave: false }, { staffId: Y, share: 25, onLeave: false }];
    const recent: { staffId: string; urgent: boolean }[] = [];
    for (let i = 0; i < 100; i++) recent.unshift({ staffId: pickOperationsPic(c, recent, false)!, urgent: false });
    expect(recent.filter((r) => r.staffId === A)).toHaveLength(75);
  });

  test('a person on leave gets none; nobody left = null', () => {
    const c = [{ staffId: A, share: 50, onLeave: true }, { staffId: Y, share: 50, onLeave: false }];
    expect(pickOperationsPic(c, [], false)).toBe(Y);
    expect(pickOperationsPic([{ staffId: A, share: 50, onLeave: true }], [], false)).toBeNull();
    expect(pickOperationsPic([{ staffId: A, share: 0, onLeave: false }], [], false)).toBeNull();
  });

  test('urgent orders are counted on their own', () => {
    const c = [{ staffId: A, share: 50, onLeave: false }, { staffId: Y, share: 50, onLeave: false }];
    const recent = [{ staffId: A, urgent: true }, { staffId: Y, urgent: false }, { staffId: Y, urgent: false }];
    expect(pickOperationsPic(c, recent, true)).toBe(Y);
    expect(pickOperationsPic(c, recent, false)).toBe(A);
  });
});

describe('isUrgentOrder', () => {
  test('no date is urgent; within the days is urgent; later is not', () => {
    expect(isUrgentOrder(null, '2026-12-22', 10)).toBe(true);
    expect(isUrgentOrder('2027-01-01', '2026-12-22', 10)).toBe(true);
    expect(isUrgentOrder('2027-01-02', '2026-12-22', 10)).toBe(false);
  });
});

describe('nextDutyMonth', () => {
  test('turns go to the next person; the other does SO Entry & GRN', () => {
    expect(nextDutyMonth([A, Y], { po: A, grn: Y })).toEqual({ po: Y, grn: A });
    expect(nextDutyMonth([A, Y], null)).toEqual({ po: A, grn: Y });
    expect(nextDutyMonth([A], null)).toEqual({ po: A, grn: A });
  });
});
