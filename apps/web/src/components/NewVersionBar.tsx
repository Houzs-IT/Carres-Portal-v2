import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Button from "@/components/kit/Button";
import {
  LATER_MS, VERSION_CHECK_MS, alreadyTried, couldLose, engineFrameBusy, hasEngineFrame, startAutoUpdate, type AutoUpdate,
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

  if (!latest || later || PUBLIC_PAGE.test(pathname)) return null;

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
      data-version-bar
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 z-50 flex w-max max-w-[calc(100vw-24px)] -translate-x-1/2 flex-wrap items-center gap-2 rounded-lg border border-c-btn-border bg-white px-3 py-2 text-body text-c-ink shadow-lg print:hidden"
    >
      <span>
        {VERSION_WORDS.ready}
        {alreadyTried(latest) ? "" : ` ${VERSION_WORDS.byItself}`}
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
