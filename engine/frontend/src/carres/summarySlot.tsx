/* Carres (owner 2026-12-23, plan point 3): no KPI boxes above a list. A page's
   figures sit behind one "Summary" button in the table's toolbar and open as a
   panel on the table's left — the Sales Orders way (MfgSalesOrdersListV2).

   A page wraps its StatCards in <CarresSummary>. The first DataTable on the page
   shows them: the button in its toolbar, the panel beside it, each StatCard drawn
   as one line (label left, figure right, still clickable). A page with no table
   on screen (a Cards view) gets the same button and panel where the cards were. */
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ChevronLeft, PanelLeftOpen } from "lucide-react";
import { cn } from "../lib/utils";

/** True inside the Summary panel: a StatCard draws itself as one line. */
export const SummaryRowContext = createContext(false);
export const useSummaryRow = () => useContext(SummaryRowContext);

type Store<T> = { get: () => T; subscribe: (f: () => void) => () => void; emit: () => void };
function store<T>(get: () => T): Store<T> {
  const subs = new Set<() => void>();
  return { get, subscribe: (f) => (subs.add(f), () => void subs.delete(f)), emit: () => subs.forEach((f) => f()) };
}

let content: { id: string; node: ReactNode } | null = null;
const contentStore = store(() => content?.node ?? null);
const tables: string[] = [];
const tableStore = store(() => tables[0] ?? null);

/** Wraps a page's StatCards. Renders nothing while a table shows them. */
export function CarresSummary({ children }: { children: ReactNode }) {
  const id = useId();
  useLayoutEffect(() => {
    content = { id, node: children };
    contentStore.emit();
  });
  useEffect(
    () => () => {
      if (content?.id === id) {
        content = null;
        contentStore.emit();
      }
    },
    [id],
  );
  const owner = useSyncExternalStore(tableStore.subscribe, tableStore.get, tableStore.get);
  if (owner) return null;
  return <StandaloneSummary>{children}</StandaloneSummary>;
}

function StandaloneSummary({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mb-3 flex items-start gap-3">
      <SummaryToggle open={open} onToggle={() => setOpen((o) => !o)} />
      {open && <SummaryPanel onHide={() => setOpen(false)}>{children}</SummaryPanel>}
    </div>
  );
}

/** For DataTable: the figures this table shows, or null (not the first table, or none on the page). */
export function useTableSummary(): ReactNode {
  const id = useId();
  useEffect(() => {
    tables.push(id);
    tableStore.emit();
    return () => {
      const i = tables.indexOf(id);
      if (i >= 0) tables.splice(i, 1);
      tableStore.emit();
    };
  }, [id]);
  const owner = useSyncExternalStore(tableStore.subscribe, tableStore.get, tableStore.get);
  const node = useSyncExternalStore(contentStore.subscribe, contentStore.get, contentStore.get);
  return owner === id ? node : null;
}

export function SummaryToggle({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      data-tb="summary"
      onClick={onToggle}
      aria-pressed={open}
      title={open ? "Hide summary" : "Show summary"}
      className={cn(
        "inline-flex h-11 items-center gap-1.5 rounded-md border px-3 text-[11px] font-semibold uppercase tracking-wider transition-colors sm:h-8",
        open
          ? "border-primary/40 bg-primary-soft text-primary"
          : "border-border bg-surface text-ink-secondary hover:border-primary/40 hover:bg-primary-soft hover:text-primary",
      )}
    >
      <PanelLeftOpen size={13} />
      Summary
    </button>
  );
}

export function SummaryPanel({ children, onHide }: { children: ReactNode; onHide: () => void }) {
  return (
    <aside aria-label="Summary" className="w-[248px] shrink-0 rounded-lg border border-border bg-surface p-3">
      <div className="mb-2 flex h-8 items-center gap-2">
        <span className="flex-1 text-[14px] font-semibold text-ink">Summary</span>
        <button
          type="button"
          onClick={onHide}
          aria-label="Hide summary"
          title="Hide summary"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-ink-secondary hover:bg-primary-soft hover:text-primary"
        >
          <ChevronLeft size={16} />
        </button>
      </div>
      <SummaryRowContext.Provider value={true}>
        <div className="flex flex-col">{children}</div>
      </SummaryRowContext.Provider>
    </aside>
  );
}
