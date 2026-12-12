// The few pieces the Meetings page needs from the app, kept in one file so the other page files stay copies of the
// Houzs IT Hub's (frontend/src/pages/meetings, 11 Dec 2026), which it shares with Houzs ERP, Hookka ERP and Theconts.
// Carres differences in the copied files are marked "// Carres"; besides those, the copies differ from the hub's in:
//   - imports: the hub's "./meetings" is this app's lib/meetings.ts, and the hub's app imports come from here;
//   - class names: the hub's type scale (text-body, text-meta, ...) is written as the pixel sizes it stands for
//     (text-[13px], text-[12px], ...), and bg-canvas, border-line, text-ink-subtle, text-primary-on, bg-loz-red-ink
//     and var(--primary) are this app's bg-bg, border-border, text-ink-secondary, text-white, bg-err and var(--hz-primary);
//   - CalendarFilterSheet slides up with CSS (meetings.css) instead of the motion package, which this app does not have.
import { useCallback, useSyncExternalStore, type ReactNode } from "react";
import { X } from "lucide-react";
import { api as client } from "../../api/client";
import { useRefreshMeetingsUnread } from "../../hooks/useAmendmentApprovals";
import { cn } from "../../lib/utils";
import "./meetings.css";

export { cn, useRefreshMeetingsUnread };
export { TabStrip } from "../../components/TabStrip";
export { openLoadedTab } from "../../lib/openLoadedTab";

export const errorText = (error: unknown, fallback?: string): string => (error instanceof Error ? error.message : fallback ?? String(error));

// Every read goes to the network: a signal makes the app's client skip its shared cache, so the minute poll and a
// re-read after a booking see the hub's answer now, not a cached one.
export const api = {
  get: <T,>(path: string) => client.get<T>(path, { signal: new AbortController().signal }),
  post: <T = unknown,>(path: string, body?: unknown) => client.post<T>(path, body ?? {}),
  patch: <T = unknown,>(path: string, body?: unknown) => client.patch<T>(path, body ?? {}),
  postForm: <T = unknown,>(path: string, form: FormData) => client.postForm<T>(path, form),
  fetchBlobUrl: (path: string, mime?: string | null): Promise<string> => client.fetchBlobUrl(path, mime),
};

export function RemovableChip({ label, removeLabel, onRemove, className }: { label: ReactNode; removeLabel: string; onRemove: () => void; className?: string }) {
  return (
    <span className={cn("inline-flex h-7 items-center gap-1 rounded-full bg-primary-soft pl-2.5 pr-1 text-[12px] text-primary-ink", className)}>
      {label}
      <button type="button" aria-label={removeLabel} className="tap inline-flex items-center justify-center rounded-full p-0.5" onClick={onRemove}><X size={13} /></button>
    </span>
  );
}

export function DateField(props: { value: string; onChange: (v: string) => void; fullWidth?: boolean; min?: string; "aria-label"?: string }) {
  // The native field shows the browser's locale order (mm/dd in en-US), so its text is hidden and dd/mm/yyyy is drawn over it.
  return (
    <span className={cn("relative inline-flex", props.fullWidth && "w-full")}>
      <input type="date" aria-label={props["aria-label"]} min={props.min} value={props.value} onChange={(event) => props.onChange(event.target.value)}
        onClick={(event) => { const input = event.currentTarget; if ("showPicker" in input) input.showPicker(); /* older browsers have no showPicker */ }}
        className={cn("tap rounded-md border border-border bg-surface text-[13px] font-normal text-transparent", props.fullWidth ? "h-8 w-full px-3" : "h-9 px-2")} />
      <span aria-hidden="true" className={cn("pointer-events-none absolute inset-y-0 left-0 flex items-center text-[13px]", props.fullWidth ? "px-3" : "px-2", props.value ? "text-ink" : "text-ink-muted")}>
        {props.value ? props.value.split("-").reverse().join("/") : "dd/mm/yyyy"}
      </span>
    </span>
  );
}

// Tailwind's sm and lg breakpoints, for code that has to know the layout in JS.
export const PHONE_QUERY = "(max-width: 639px)";
const DESKTOP_QUERY = "(min-width: 1024px)";

export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback((onChange: () => void) => {
    const mediaQueryList = window.matchMedia(query);
    mediaQueryList.addEventListener("change", onChange);
    return () => mediaQueryList.removeEventListener("change", onChange);
  }, [query]);
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

export const useIsDesktop = (): boolean => useMediaQuery(DESKTOP_QUERY);

export const prefersReducedMotion = (): boolean => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
