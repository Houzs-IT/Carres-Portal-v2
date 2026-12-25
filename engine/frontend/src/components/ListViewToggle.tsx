import { LayoutGrid, Table as TableIcon } from "lucide-react";
import { cn } from "../lib/utils";

/** Table / Cards switch for a list page — icons only, the name shows on hover.
 *  Carres (owner 2026-12-23): one toggle for every list, as on Sales Orders. */
export function ViewToggle({
  value,
  onChange,
}: {
  value: "table" | "cards";
  onChange: (v: "table" | "cards") => void;
  /** Kept for callers written before 2026-12-23; every toggle is compact now. */
  compact?: boolean;
}) {
  const btn = (which: "table" | "cards", label: string, Icon: typeof TableIcon) => {
    const active = value === which;
    return (
      <button
        type="button"
        onClick={() => onChange(which)}
        aria-pressed={active}
        aria-label={label}
        title={label}
        className={cn(
          "inline-flex h-6 w-7 items-center justify-center rounded transition-colors",
          active ? "bg-primary text-white shadow-sm" : "text-ink-secondary hover:bg-primary-soft hover:text-primary",
        )}
      >
        <Icon size={13} />
      </button>
    );
  };
  return (
    /* data-tb="view": last in a list table's toolbar (carres/list.css). */
    <span data-tb="view" className="contents">
      <div className="inline-flex h-11 items-center gap-0.5 rounded-md border border-border bg-surface p-0.5 sm:h-8">
        {btn("table", "Table", TableIcon)}
        {btn("cards", "Cards", LayoutGrid)}
      </div>
    </span>
  );
}
