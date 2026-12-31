/* Carres (owner 2026-12-15, extended to every record page 24 Dec 2026): the order page's record parts, one copy
   for every detail page — a label on the left in grey, the value beside it, "Not provided" when empty; side cards
   with a bold title in normal case; key-date rows. */
import type { ReactNode } from "react";
import { cn } from "../lib/utils";

export function Field({
  label,
  value,
  span = 1,
  muted,
  mono,
  accent,
}: {
  label: string;
  value: ReactNode;
  span?: 1 | 2 | 3 | 4;
  muted?: boolean;
  mono?: boolean;
  /** Draws the value in the brand blue (a document number that links on). */
  accent?: boolean;
}) {
  /* Record grids are two columns wide (the order page): a wider field takes the whole row. */
  const spanCls = span === 1 ? "" : "sm:col-span-2";
  return (
    /* Owner 2026-12-15: an empty fact reads "Not provided" in light grey, never a bare dash. */
    <div className={cn("grid grid-cols-[120px_minmax(0,1fr)] items-baseline gap-3", spanCls)}>
      <div className="text-[12.5px] text-ink-muted">{label}</div>
      <div
        className={cn(
          "min-w-0 text-[13.5px] leading-snug",
          muted || value === "—" ? "text-ink-muted" : "font-medium text-ink",
          mono && value !== "—" && "font-mono",
          accent && value !== "—" && "text-primary"
        )}
      >
        {value === "—" ? "Not provided" : value}
      </div>
    </div>
  );
}

export function AsideCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-4 shadow-stone">
      <div className="mb-3 text-[14px] font-semibold text-ink">
        {title}
      </div>
      {children}
    </div>
  );
}

export function KeyDateRow({ k, v, muted, danger }: { k: string; v: string; muted?: boolean; danger?: boolean }) {
  return (
    <div className="flex items-center justify-between py-1">
      <span className="text-[12.5px] text-ink-muted">{k}</span>
      <span
        className={cn(
          "text-[13px] font-semibold",
          danger ? "text-err" : muted ? "text-ink-muted" : "text-ink"
        )}
      >
        {v}
      </span>
    </div>
  );
}
