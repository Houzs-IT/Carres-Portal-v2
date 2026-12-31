import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";
import { useDialogOptional } from "../hooks/useDialog";
import { RefreshCw } from "lucide-react";
import { useVersionCheck } from "../hooks/useVersionCheck";
import { chunkFailureSnapshot, subscribeChunkFailure } from "../lib/staleBuild";
import { runBeforeManualReload } from "../lib/beforeManualReload";
import { LATER_MS, alreadyTried, startAutoUpdate, workOnScreen, type AutoUpdate } from "../lib/autoUpdate";
import { carresPortalOrigin } from "../carres/embed";
import { allowNextUnload, confirmLeaving, leaveGuardActive } from "../lib/leaveGuard";

export const REFRESH_CONFIRM = "Refresh now? Anything not saved on this screen will be lost.";

const reloadPage = () => {
  runBeforeManualReload();
  window.location.reload();
};

/**
 * NewVersionBanner — a non-blocking "this tab is behind the deploy" prompt.
 *
 * It has TWO triggers, and they are not the same event:
 *   • useVersionCheck — a poll noticed a newer build is live. Nothing has broken
 *     yet; this is the pre-warning.
 *   • lib/staleBuild — a dynamic import ALREADY failed. Something the operator
 *     clicked did not work, and every one of the 55 `await import()` handlers
 *     (print a PO, export a grid) fails silently into a toast with no way out
 *     but this. See that file's header for why one listener covers all of them.
 * The second one gets stronger copy, because the operator is not being offered
 * an upgrade — they are being told why the button they pressed did nothing.
 *
 * MOUNTED ONCE, in main.tsx's RootApp, NOT in App.tsx. AuthGate renders
 * MobileApp INSTEAD of App, so a mount inside App() reached the desktop shell
 * only and every mobile screen got no warning at all — half the product, and the
 * half used in the field. Mounting beside AuthGate covers both surfaces from one
 * site. It stays OUTSIDE the public surfaces (survey, portal, reset) on purpose:
 * those are single-screen flows, and there is no reason to poll on them.
 *
 * A newer build loads by itself when the person is free (lib/autoUpdate): on
 * opening another page, after 2 minutes away, or after 10 minutes untouched.
 * Until then this bar says so; "Refresh now" asks first when something would be
 * lost, and "Later" hides the bar for 30 minutes. (lib/chunkActionRecovery.ts
 * is the other automatic reload, for a PRINT with no unsaved work on screen.)
 *
 * useLocation is read HERE and not in App(): App creates the element tree for
 * 137 lazy routes on every render, and subscribing it to the location would
 * re-run all of that on every navigation. This banner is a leaf, so the
 * subscription costs one re-render of one pill. On mobile the pathname never
 * changes (MobileApp holds `tab`/`screen` in useState and deliberately keeps
 * them out of the URL), so there the navigation check simply never fires: the
 * 60s poll finds the build, and it loads on return or when idle, on a tab's own
 * first screen only (mobile/reloadResume.ts).
 */
export function NewVersionBanner({ reload = reloadPage }: { reload?: () => void }) {
  const { pathname } = useLocation();
  const { updateReady, latest } = useVersionCheck({ routeKey: pathname });
  const chunkFailed = useSyncExternalStore(
    subscribeChunkFailure,
    chunkFailureSnapshot,
    chunkFailureSnapshot,
  );
  const [reloading, setReloading] = useState(false);
  const [later, setLater] = useState(false);
  const auto = useRef<AutoUpdate | null>(null);
  const dialog = useDialogOptional();
  const shownPath = useRef(pathname);

  useEffect(() => {
    const update = startAutoUpdate(reload);
    auto.current = update;
    return () => update.dispose();
  }, [reload]);
  useEffect(() => {
    auto.current?.setLatest(latest);
  }, [latest]);
  useEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    auto.current?.pageChanged();
  }, [pathname]);
  useEffect(() => {
    if (!later) return;
    const timer = window.setTimeout(() => setLater(false), LATER_MS);
    return () => window.clearTimeout(timer);
  }, [later]);

  // Inside the Carres portal the portal's bar is the one bar: it is told instead.
  const portal = carresPortalOrigin();
  useEffect(() => {
    if (!portal) return;
    const byItself = !!latest && !alreadyTried(latest);
    window.parent.postMessage({ type: "carres:version", version: latest, byItself }, portal);
  }, [portal, latest]);

  // The phone app is fixed to the window: it starts below the bar (index.css).
  const bar = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const measure = () =>
      document.documentElement.style.setProperty("--version-bar-h", `${bar.current?.offsetHeight ?? 0}px`);
    measure();
    // Turning the phone rewraps the words.
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  });

  // A failed click is not put off: its way out stays on screen.
  if (!chunkFailed && (portal || !updateReady || later)) return null;

  const refresh = async () => {
    if (leaveGuardActive()) {
      if (!(await confirmLeaving())) return;
      allowNextUnload();
    } else if (workOnScreen()) {
      // No dialog to ask with (a bare mount) means no leaving.
      if (!(await dialog?.confirm(REFRESH_CONFIRM))) return;
    }
    setReloading(true);
    reload();
  };

  return (
    <div
      ref={bar}
      data-version-bar
      /* Below `lg` (useIsMobile's breakpoint, the phone app) the bar sits in the
         page flow above the app, so it covers no button; from `lg` up it floats
         at the bottom. It wraps on a narrow phone. */
      className="relative flex w-full flex-wrap items-center gap-3 bg-ink px-4 pb-2.5 pt-[calc(env(safe-area-inset-top)+10px)] text-[12.5px] text-white shadow-slab lg:fixed lg:bottom-6 lg:left-1/2 lg:z-[100] lg:w-auto lg:max-w-[calc(100vw-1.5rem)] lg:-translate-x-1/2 lg:flex-nowrap lg:rounded-full lg:py-2.5 lg:pl-[18px] lg:pr-3"
      role="status"
      aria-live="polite"
    >
      {/* breathing petrol dot */}
      <span className="relative hidden h-2 w-2 shrink-0 lg:flex">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
      </span>
      <span className="min-w-0 basis-full leading-snug lg:basis-auto">
        {chunkFailed ? "This tab is on an older version" : "A newer version is ready."}
        <span className="ml-1.5 text-ink-muted">
          {chunkFailed
            ? "· refresh to finish that action"
            : latest && alreadyTried(latest)
              ? ""
              : "It will load by itself when you are free."}
        </span>
      </span>
      <button
        type="button"
        onClick={() => void refresh()}
        disabled={reloading}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[11px] font-bold text-white hover:bg-primary-ink disabled:opacity-80"
      >
        <RefreshCw size={14} strokeWidth={2} className={reloading ? "animate-spin" : ""} />
        {reloading ? "Refreshing…" : "Refresh now"}
      </button>
      {!chunkFailed && (
        <button
          type="button"
          onClick={() => setLater(true)}
          className="shrink-0 px-1.5 py-1.5 text-[11px] font-bold text-ink-muted hover:text-white"
        >
          Later
        </button>
      )}
    </div>
  );
}
