import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Button from "@/components/kit/Button";
import {
  LATER_MS, VERSION_CHECK_MS, alreadyTried, couldLose, engineFrameBusy, hasEngineFrame, onFrameVersion,
  startAutoUpdate, type AutoUpdate, type FrameVersion,
} from "@/lib/auto-update";
import { checkForUpdate } from "@/lib/build-info";

export const VERSION_WORDS = {
  ready: "A newer version is ready.",
  byItself: "It will load by itself when you are free.",
  refresh: "Refresh now",
  later: "Later",
  confirm: "Refresh now? Anything not saved on this screen will be lost.",
};

const reloadPage = () => window.location.reload();
// Pages outsiders open (a paying customer, a delivery company): no staff message there.
const PUBLIC_PAGE = /^\/(pay\/|delivery-link\/)/;

/** Checks for a newer version, loads it when the person is free (lib/auto-update)
 *  and meanwhile shows one small bar. Mounted once, for the whole portal. */
export default function NewVersionBar({ reload = reloadPage }: { reload?: () => void }) {
  const { pathname } = useLocation();
  const [latest, setLatest] = useState<string | null>(null);
  const [later, setLater] = useState(false);
  const [engine, setEngine] = useState<FrameVersion | null>(null);
  useEffect(() => onFrameVersion(setEngine), []);
  const auto = useRef<AutoUpdate | null>(null);
  const checkNow = useRef<() => void>(() => {});
  const shownPath = useRef(pathname);

  useEffect(() => {
    const update = startAutoUpdate(reload);
    auto.current = update;
    let live = true;
    const check = async () => {
      if (document.visibilityState !== "visible") return;
      const result = await checkForUpdate();
      // An unreadable answer changes nothing.
      if (!live || result.state === "unreachable") return;
      const version = result.state === "available" ? result.commit : null;
      update.setLatest(version);
      setLatest(version);
    };
    checkNow.current = () => void check();
    const timer = window.setInterval(checkNow.current, VERSION_CHECK_MS);
    document.addEventListener("visibilitychange", checkNow.current);
    const listening = checkNow.current;
    void check();
    return () => {
      live = false;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", listening);
      update.dispose();
    };
  }, [reload]);

  useEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    auto.current?.pageChanged();
    checkNow.current();
  }, [pathname]);

  useEffect(() => {
    if (!later) return;
    const timer = window.setTimeout(() => setLater(false), LATER_MS);
    return () => window.clearTimeout(timer);
  }, [later]);

  // Full-window screens start below the bar on a phone (they read this height).
  const bar = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const measure = () =>
      document.documentElement.style.setProperty("--version-bar-h", `${bar.current?.offsetHeight ?? 0}px`);
    measure();
    // Turning the phone rewraps the words.
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  });

  if ((!latest && !engine) || later || PUBLIC_PAGE.test(pathname)) return null;
  const byItself = latest ? !alreadyTried(latest) : !!engine?.byItself;

  const leave = (lose: boolean) => {
    if (lose && !window.confirm(VERSION_WORDS.confirm)) return;
    reload();
  };
  const refresh = () => {
    const lose = couldLose();
    if (lose || !hasEngineFrame()) return leave(lose);
    void engineFrameBusy("refresh").then(leave);
  };

  return (
    <div
      ref={bar}
      data-version-bar
      role="status"
      aria-live="polite"
      /* On a phone it sits in the page flow above the app, so it covers no button. */
      className="relative flex w-full flex-wrap items-center justify-center gap-2 border-b border-c-btn-border bg-white px-3 py-2 text-body text-c-ink print:hidden md:fixed md:bottom-20 md:left-1/2 md:z-50 md:w-max md:max-w-[calc(100vw-24px)] md:-translate-x-1/2 md:rounded-lg md:border md:shadow-lg"
    >
      <span>
        {VERSION_WORDS.ready}
        {byItself ? ` ${VERSION_WORDS.byItself}` : ""}
      </span>
      <Button
        variant="primary"
        size="sm"
        onClick={refresh}
      >
        {VERSION_WORDS.refresh}
      </Button>
      <Button variant="ghost" size="sm" onClick={() => setLater(true)}>
        {VERSION_WORDS.later}
      </Button>
    </div>
  );
}
