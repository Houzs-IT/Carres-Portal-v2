/**
 * The phone app keeps the screen on show in memory only, so a newer version
 * loads by itself only on the Orders list or the first Profile screen (every
 * user has one), and that tab is kept across the reload (lib/autoUpdate). The
 * other tabs open records inside themselves.
 */
import { useEffect, useState } from "react";
import { clearTouched, holdScreen } from "../lib/autoUpdate";
import { onBeforeManualReload } from "../lib/beforeManualReload";

const KEY = "houzs-mobile-tab-resume";
const TTL_MS = 60_000;
type ResumedTab = "orders" | "profile";

/** The tab the reload that just happened was taken from, or null. */
function savedResume(): ResumedTab | null {
  try {
    const [tab, at] = (sessionStorage.getItem(KEY) ?? "").split(" ");
    if (tab !== "orders" && tab !== "profile") return null;
    return Date.now() - Number(at) < TTL_MS ? tab : null;
  } catch {
    return null;
  }
}

/** Read once, when the phone app opens: the tab to go back to, or null. */
export function useResumedTab(): ResumedTab | null {
  const [resumed] = useState(savedResume);
  useEffect(() => {
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      /* nothing stored, nothing to forget */
    }
  }, []);
  return resumed;
}

/** `atTabHome`: a tab's own first screen is on show, with no sheet over it. */
export function useReloadResume(tab: string, atTabHome: boolean, screenKey: string): void {
  // The phone app changes screens without changing the address.
  useEffect(() => clearTouched(), [tab, screenKey]);
  const resumable = atTabHome && (tab === "orders" || tab === "profile");
  useEffect(() => {
    if (!resumable) return holdScreen();
    return onBeforeManualReload(() => {
      sessionStorage.setItem(KEY, `${tab} ${Date.now()}`);
    });
  }, [resumable, tab]);
}

/** A tab's own sub-screens (Profile), which a reload would not come back to. */
export function useSubScreen(atHome: boolean): void {
  useEffect(() => {
    if (!atHome) return holdScreen();
    clearTouched();
  }, [atHome]);
}
