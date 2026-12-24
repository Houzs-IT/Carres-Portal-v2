/* Carres (owner 2026-12-15 on the Sales Orders quick view, every list's quick view 24 Dec 2026): label beside
   value in normal case, bold black section titles, "Not provided" for an empty fact, no lines between facts. */
import type { ReactNode } from "react";
import { cn } from "../lib/utils";

export function MetaItem({ k, v, mono }: { k: string; v: ReactNode; mono?: boolean }) {
  return (
    <div className="grid grid-cols-[96px_minmax(0,1fr)] items-baseline gap-3">
      <dt className="text-[12.5px] text-ink-muted">{k}</dt>
      <dd
        className={cn(
          "min-w-0 text-[13px]",
          v === "—" ? "text-ink-muted" : "font-medium text-ink",
          mono && v !== "—" && "font-mono"
        )}
      >
        {v === "—" ? "Not provided" : v}
      </dd>
    </div>
  );
}

export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <div className="mb-2.5 mt-6 text-[14px] font-semibold text-ink">
      {children}
    </div>
  );
}

export function RowKV({ k, v }: { k: string; v: ReactNode }) {
  return (
    <div className="flex items-baseline gap-3 px-4 py-1 last:pb-3.5">
      <span className="w-[96px] shrink-0 text-[12.5px] text-ink-muted">{k}</span>
      <span className={cn("flex-1 text-[13px] leading-relaxed", v === "—" ? "text-ink-muted" : "font-medium text-ink")}>
        {v === "—" ? "Not provided" : v}
      </span>
    </div>
  );
}
