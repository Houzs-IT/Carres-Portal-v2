import { cn } from "../lib/utils";

export function SearchScopeHint({
  scope,
  searching = false,
  countPending = false,
  resultCount,
  loadedLimit,
  term = "",
  className,
}: {
  /** Only a search limited to the loaded rows says so (owner 2026-12-23: no line for a full search). */
  scope: "loaded";
  searching?: boolean;
  countPending?: boolean;
  resultCount?: number;
  /** Known upstream cap for client-side search (for example latest 500 rows). */
  loadedLimit?: number;
  term?: string;
  className?: string;
}) {
  return (
    <div className={cn("text-[10px] text-ink-muted", className)} data-search-scope>
      {loadedLimit
        ? `Searches up to ${loadedLimit.toLocaleString()} loaded rows only`
        : "Searches loaded rows only"}
      {!searching && !countPending && resultCount != null && (
        <span>
          {" · "}
          {/* Carres: one record, one match (16 Nov 2026). */}
          {term.trim()
            ? `${resultCount.toLocaleString()} ${resultCount === 1 ? "match" : "matches"}`
            : `${resultCount.toLocaleString()} ${resultCount === 1 ? "record" : "records"}`}
        </span>
      )}
    </div>
  );
}
