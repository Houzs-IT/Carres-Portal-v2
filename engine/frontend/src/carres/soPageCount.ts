/* Carres only: the line under the Sales Orders table (owner 2026-12-11, SO-Round1 blueprint):
   "6 orders · Sofa 6 sets · Mattress 4 · Bedframe 1". Counts the orders and the pieces of the
   orders on this page, by item group; a sofa counts in sets. Words are written out in full. */
import { badgeFor } from "../vendor/scm/lib/category-badges";

type Line = { item_group?: string | null; qty?: number | null; build_key?: string | null };

const FULL: Record<string, string> = { ACC: "Accessory", OTHERS: "Other" };
const nameOf = (group: string | null | undefined): string => {
  const label = badgeFor(group).label || "OTHERS";
  if (FULL[label]) return FULL[label];
  return label.charAt(0) + label.slice(1).toLowerCase();
};

export function soPageCountText(rows: ReadonlyArray<{ lines?: ReadonlyArray<Line> }>, total: number): string {
  const n = rows.length;
  const orders = n < total ? `${n} of ${total} orders` : `${n} ${n === 1 ? "order" : "orders"}`;
  const by = new Map<string, number>();
  for (const r of rows) {
    const builds = new Set<string>(); // a sofa build is stored as one row per module; count it once
    for (const l of r.lines ?? []) {
      const q = Number(l.qty ?? 0);
      if (!q || l.item_group?.toLowerCase() === "service") continue; // a service fee is not a piece
      if (l.build_key) {
        if (builds.has(l.build_key)) continue;
        builds.add(l.build_key);
      }
      const k = nameOf(l.item_group);
      by.set(k, (by.get(k) ?? 0) + q);
    }
  }
  const parts = [...by.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([k, q]) => (k === "Sofa" ? `${k} ${q} ${q === 1 ? "set" : "sets"}` : `${k} ${q}`));
  return [orders, ...parts].join(" · ");
}
