/**
 * The phone app keeps the screen on show in memory only, so a newer version
 * loads by itself only on the Orders list, and that tab is kept across the
 * reload (lib/autoUpdate). The other tabs open records inside themselves.
 */
import { useEffect, useState } from "react";
import { clearTouched, holdBusy } from "../lib/autoUpdate";
import { onBeforeManualReload } from "../lib/beforeManualReload";

const KEY = "houzs-mobile-tab-resume";
const TTL_MS = 60_000;

/** True when the reload that just happened was taken from the Orders list. */
function savedResume(): boolean {
  try {
    const at = Number(sessionStorage.getItem(KEY));
    return at > 0 && Date.now() - at < TTL_MS;
  } catch {
    return false;
  }
}

/** Read once, when the phone app opens: the tab to go back to, or null. */
export function useResumedTab(): "orders" | null {
  const [resumed] = useState(savedResume);
  useEffect(() => {
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      /* nothing stored, nothing to forget */
    }
  }, []);
  return resumed ? "orders" : null;
}

/** `atTabHome`: a tab's own first screen is on show, with no sheet over it. */
export function useReloadResume(tab: string, atTabHome: boolean, screenKey: string): void {
  // The phone app changes screens without changing the address.
  useEffect(() => clearTouched(), [tab, screenKey]);
  const resumable = atTabHome && tab === "orders";
  useEffect(() => {
    if (!resumable) return holdBusy();
    return onBeforeManualReload(() => {
      sessionStorage.setItem(KEY, String(Date.now()));
    });
  }, [resumable]);
}
