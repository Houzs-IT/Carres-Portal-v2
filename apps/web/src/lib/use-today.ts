import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { appTodayIso } from "./fmt-date";

/* Today in Malaysia, for a screen left open. A screen that works out "today" once keeps yesterday, and last
   month, after midnight until it is reloaded. Screens with typed input keep the day they were opened on. */

const DAY_MS = 86_400_000;
const MALAYSIA_OFFSET_MS = 8 * 3_600_000;
/** A read sent in the first second of the day could still be answered with yesterday when two clocks differ. */
export const READ_AGAIN_AFTER_MS = 5_000;

const listeners = new Set<() => void>();
let midnight: ReturnType<typeof setTimeout> | undefined;

function waitForMidnight() {
  clearTimeout(midnight);
  midnight = setTimeout(checkDay, DAY_MS - ((Date.now() + MALAYSIA_OFFSET_MS) % DAY_MS));
}
function checkDay() {
  for (const listener of [...listeners]) listener();
  waitForMidnight();
}
/** A sleeping tablet holds timers back, so looking at the screen again checks the day too. */
const checkWhenSeen = () => {
  if (document.visibilityState !== "hidden") checkDay();
};

function subscribe(listener: () => void) {
  if (!listeners.size) {
    waitForMidnight();
    document.addEventListener("visibilitychange", checkWhenSeen);
    window.addEventListener("focus", checkWhenSeen);
    window.addEventListener("pageshow", checkWhenSeen);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size) return;
    clearTimeout(midnight);
    document.removeEventListener("visibilitychange", checkWhenSeen);
    window.removeEventListener("focus", checkWhenSeen);
    window.removeEventListener("pageshow", checkWhenSeen);
  };
}

/** Today in Malaysia (`YYYY-MM-DD`). Whoever uses it is drawn again when the day turns. */
export const useToday = (): string => useSyncExternalStore(subscribe, appTodayIso, appTodayIso);

/** The month (`YYYY-MM`) a month arrow lands on. Counted from the 1st, so no month is skipped. */
export function stepMonth(month: string, delta: number): string {
  const [year, mon] = month.split("-").map(Number);
  return new Date(Date.UTC(year, mon - 1 + delta, 1)).toISOString().slice(0, 7);
}

/** The month on screen. It moves on by itself while it is this month; another month, once picked, stays. */
export function useMonthOnScreen(): [month: string, step: (delta: number) => void] {
  const current = useToday().slice(0, 7);
  const [picked, setPicked] = useState<string | null>(null);
  const step = (delta: number) =>
    setPicked((was) => {
      const next = stepMonth(was ?? current, delta);
      return next === current ? null : next;
    });
  return [picked ?? current, step];
}

/** Reads again when the day turns, for a screen whose "today" comes in the server's answer. */
export function useOnNewDay(readAgain: () => void) {
  const today = useToday();
  const shownDay = useRef(today);
  const latest = useRef(readAgain);
  latest.current = readAgain;
  useEffect(() => {
    if (shownDay.current === today) return;
    const t = setTimeout(() => {
      shownDay.current = today;
      latest.current();
    }, READ_AGAIN_AFTER_MS);
    return () => clearTimeout(t);
  }, [today]);
}
