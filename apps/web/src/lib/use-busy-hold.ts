import { useEffect } from "react";
import { holdBusy } from "./auto-update";

/** While `busy`, a newer version waits: this screen lives in memory only. */
export function useBusyHold(busy: boolean): void {
  useEffect(() => (busy ? holdBusy() : undefined), [busy]);
}
