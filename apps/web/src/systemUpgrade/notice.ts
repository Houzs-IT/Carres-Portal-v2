// The same file in apps/web/src/systemUpgrade and engine/frontend/src/carres/systemUpgrade; copies.test.ts there keeps them
// equal. What differs between the two is in app.ts beside it.
// The slim line days ahead: only for someone signed in, never in front of a customer or a supplier.
import { noticeAllowed } from "./app";
import type { UpgradeAnswer } from "./state";
import { spoken } from "./words";

const SEEN = "carres_maintenance_seen";
const HOUR_MS = 60 * 60_000;

export type UpgradeNotice = { kind: "planned" | "cancelled"; key: string; startsAt: number; endsAt: number | null };
type Seen = { key: string; at: number };
let hiddenHere: Seen | null = null;

function lastSeen(): Seen | null {
  try {
    const raw = JSON.parse(localStorage.getItem(SEEN) ?? "null") as Partial<Seen> | null;
    return typeof raw?.key === "string" && typeof raw.at === "number" ? { key: raw.key, at: raw.at } : hiddenHere;
  } catch {
    return hiddenHere;
  }
}

/** OK was pressed. A new time is a new key, so it shows again. */
export function noticeSeen(notice: UpgradeNotice, now: number): void {
  hiddenHere = { key: notice.key, at: now };
  try { localStorage.setItem(SEEN, JSON.stringify(hiddenHere)); } catch { /* hidden on this page only */ }
}

function hidden(notice: UpgradeNotice, now: number): boolean {
  const seen = lastSeen();
  if (seen?.key !== notice.key) return false;
  if (notice.kind === "cancelled") return true;
  const hourBefore = notice.startsAt - HOUR_MS;
  return spoken(seen.at).day === spoken(now).day && !(now >= hourBefore && seen.at < hourBefore);
}

export function upgradeNotice(answer: UpgradeAnswer | null, now: number): UpgradeNotice | null {
  if (answer?.state !== "open" || !noticeAllowed()) return null;
  const said = answer.planned ?? answer.cancelled;
  if (!said || said.startsAt <= now) return null;
  const kind = answer.planned ? "planned" : "cancelled";
  const notice: UpgradeNotice = { kind, key: `${kind}:${said.startsAt}:${said.endsAt ?? ""}`, startsAt: said.startsAt, endsAt: said.endsAt };
  return hidden(notice, now) ? null : notice;
}
