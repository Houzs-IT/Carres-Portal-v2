// ----------------------------------------------------------------------------
// OPERATIONS PIC — who follows a new Sales Order (owner Jess, 21-22 Dec 2026).
//
// The same rule as the Settings tab in Carres Master: every Operation person has a
// share of every 100 new orders ("50" = gets 50 of every 100). A person on leave
// that day gets none. Urgent orders (Cust. ETA within the set days, or no date yet)
// are shared by the same shares, counted on their own, so one person does not end up
// with all the urgent work.
//
// PURE: no database. The route reads the shares, the leave and the recent orders,
// and this decides. Tested in operations-pic.test.ts.
// ----------------------------------------------------------------------------

export type PicCandidate = { staffId: string; share: number; onLeave: boolean };
export type RecentPick = { staffId: string; urgent: boolean };

/** How many recent orders of the same kind are looked at to keep the shares even. */
export const PIC_WINDOW = 100;

/** Whether an order counts as urgent: no customer date yet, or the date within `urgentDays`. */
export function isUrgentOrder(custEta: string | null | undefined, today: string, urgentDays: number): boolean {
  if (!custEta) return true;
  const eta = Date.parse(`${String(custEta).slice(0, 10)}T00:00:00Z`);
  const now = Date.parse(`${today}T00:00:00Z`);
  if (Number.isNaN(eta) || Number.isNaN(now)) return true;
  return (eta - now) / 86_400_000 <= urgentDays;
}

/**
 * The person who gets the next order, or null when nobody can (no share set, or
 * everyone with a share is on leave): the order then shows "Not assigned" and only
 * Jess sets it.
 *
 * Picks the person furthest BEHIND their share among the last PIC_WINDOW orders of the
 * same kind (urgent or not). Ties go to whoever has fewer of those orders, then to the
 * larger share, then by id so the answer never depends on list order.
 */
export function pickOperationsPic(
  candidates: ReadonlyArray<PicCandidate>,
  recent: ReadonlyArray<RecentPick>,
  urgent: boolean,
): string | null {
  const eligible = candidates.filter((c) => c.share > 0 && !c.onLeave);
  if (eligible.length === 0) return null;
  const total = eligible.reduce((s, c) => s + c.share, 0);
  const window = recent.filter((r) => r.urgent === urgent).slice(0, PIC_WINDOW);
  const ids = new Set(eligible.map((c) => c.staffId));
  const counted = window.filter((r) => ids.has(r.staffId));
  const n = counted.length + 1; // this order included
  const count = (id: string) => counted.filter((r) => r.staffId === id).length;
  const ranked = eligible
    .map((c) => ({ c, behind: (c.share / total) * n - count(c.staffId), have: count(c.staffId) }))
    .sort((a, b) =>
      b.behind - a.behind ||
      a.have - b.have ||
      b.c.share - a.c.share ||
      (a.c.staffId < b.c.staffId ? -1 : a.c.staffId > b.c.staffId ? 1 : 0));
  return ranked[0]!.c.staffId;
}

/** The PO Duty and SO Entry & GRN for a month the table does not hold yet: the next person in turn. */
export function nextDutyMonth(
  people: ReadonlyArray<string>,
  last: { po: string | null; grn: string | null } | null,
): { po: string | null; grn: string | null } {
  if (people.length === 0) return { po: null, grn: null };
  if (people.length === 1) return { po: people[0]!, grn: people[0]! };
  const at = last?.po ? people.indexOf(last.po) : -1;
  const po = people[(at + 1) % people.length]!;
  const grn = people[(people.indexOf(po) + 1) % people.length]!;
  return { po, grn };
}
