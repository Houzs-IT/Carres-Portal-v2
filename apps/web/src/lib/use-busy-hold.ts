import { useEffect } from "react";
import { clearTouched, holdBusy } from "./auto-update";

/** While `busy`, a newer version waits: this screen lives in memory only. When
 *  not busy the screen is at its start again, though the address never changed
 *  (the point of sale is one address), so what was done on it is forgotten. */
export function useBusyHold(busy: boolean): void {
  useEffect(() => {
    if (busy) return holdBusy();
    clearTouched();
  }, [busy]);
}
