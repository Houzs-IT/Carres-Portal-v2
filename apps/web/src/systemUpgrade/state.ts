// The same file in apps/web/src/systemUpgrade and engine/frontend/src/carres/systemUpgrade; copies.test.ts there keeps them
// equal. What differs between the two is in app.ts beside it.
// What this page knows of the maintenance switch, and what it shows for it. The page asks the API's own
// status address; a request the API refuses for maintenance makes it ask at once.
import { API_BASE, REPEATABLE } from "./app";

const HEADER = "X-System-Upgrade";
const TESTER_HEADER = "X-Tester-Pass";
const TESTER_KEY = "carres_maintenance_tester";
const ASK_LIMIT_MS = 10_000;
const ASK_EVERY_MS = 30_000;
const ASK_SOONER_MS = 10_000;
const SERVERS_AGREE_AFTER_MS = 20_000;
const SAVE_CHAIN_MS = 3_000;
const REOPENED_SHOWN_MS = 30_000;

export type PlannedTimes = { startsAt: number; endsAt: number | null };
export type UpgradeAnswer = {
  state: "open" | "soon" | "closed";
  changedAt: number | null;
  startsAt: number | null;
  serverClosesAt: number | null;
  expectedEndAt: number | null;
  note: string;
  planned: PlannedTimes | null;
  cancelled: PlannedTimes | null;
  tester: boolean;
  askedAt: number;
  clockAhead: number;
};
export type UpgradeScreen = "none" | "soon" | "covered" | "testing" | "reopened";

let realFetch: typeof fetch = (input, init) => window.fetch(input, init);

const at = (value: unknown): number | null => {
  const ms = typeof value === "string" ? Date.parse(value) : NaN;
  return Number.isNaN(ms) ? null : ms;
};
const times = (value: unknown): PlannedTimes | null => {
  const said = (value ?? {}) as { startsAt?: unknown; expectedEndAt?: unknown };
  const startsAt = at(said.startsAt);
  return startsAt === null ? null : { startsAt, endsAt: at(said.expectedEndAt) };
};

/** Anything it does not understand is an error, so the last answer stays. */
export function readAnswer(raw: Record<string, unknown>, askedAt: number): UpgradeAnswer {
  const { state, changedAt, note } = raw;
  if (state !== "open" && state !== "soon" && state !== "closed") throw new Error("No maintenance status");
  const words = (note as { en?: unknown } | null)?.en;
  const serverNow = at(raw.now);
  return {
    state,
    changedAt: typeof changedAt === "number" ? changedAt : null,
    startsAt: at(raw.startsAt), serverClosesAt: at(raw.serverClosesAt), expectedEndAt: at(raw.expectedEndAt),
    note: typeof words === "string" ? words : "",
    planned: times(raw.planned), cancelled: times(raw.cancelled),
    tester: raw.tester === true,
    askedAt, clockAhead: serverNow === null ? 0 : serverNow - askedAt,
  };
}

// ── which screen ────────────────────────────────────────────────────────────

let refusedAt: number | null = null;
let closedAs: number | null = null;
let covered = false;
let saveRefused = false;
let reopenedAt: number | null = null;
let opening: { promise: Promise<void>; open: () => void } | null = null;
let sending = 0;
let savedAt = -Infinity;

const stillSaving = () => sending > 0 || performance.now() - savedAt < SAVE_CHAIN_MS;

/** An "open" from a server that has not heard of the closing yet must not lift the cover. */
function newerThanRefusal(answer: UpgradeAnswer): boolean {
  if (refusedAt === null || answer.state === "closed") return true;
  if (closedAs !== null && answer.changedAt !== null && answer.changedAt > closedAs) return true;
  return answer.askedAt - refusedAt >= SERVERS_AGREE_AFTER_MS;
}

function blocked(answer: UpgradeAnswer | null, now: number): boolean {
  if (!answer) return refusedAt !== null;
  if (answer.tester) return false;
  if (!newerThanRefusal(answer)) return true;
  if (answer.state !== "soon") return answer.state === "closed";
  const serverNow = now + answer.clockAhead;
  if (answer.startsAt === null || serverNow < answer.startsAt) return false;
  return covered || !stillSaving() || serverNow >= (answer.serverClosesAt ?? answer.startsAt);
}

/** What the person sees now. Once covered it stays covered until an answer says open. */
export function upgradeScreen(answer: UpgradeAnswer | null, now: number): UpgradeScreen {
  if (answer?.state === "closed") closedAs = answer.changedAt;
  if (blocked(answer, now)) {
    covered = true;
    return "covered";
  }
  if (covered) {
    covered = false;
    saveRefused = false;
    reopenedAt = answer?.tester ? null : now;
  }
  refusedAt = null;
  opening?.open();
  opening = null;
  if (answer?.tester && answer.state !== "open") return "testing";
  if (answer?.state === "soon") return "soon";
  return reopenedAt !== null && now - reopenedAt < REOPENED_SHOWN_MS ? "reopened" : "none";
}

/** A press of this person was refused by this closing. */
export const pressRefused = (): boolean => saveRefused;

// ── asking ──────────────────────────────────────────────────────────────────

let last: UpgradeAnswer | null = null;
const watchers = new Set<() => void>();
const tell = () => watchers.forEach((w) => w());
/** Something else the screens look at changed: who is signed in. */
export const lookAgain = tell;
export const lastAnswer = () => last;
export function watchAnswer(watcher: () => void): () => void {
  watchers.add(watcher);
  return () => { watchers.delete(watcher); };
}

let asking: Promise<UpgradeAnswer | null> | null = null;
let timer: number | undefined;

async function askOnce(): Promise<UpgradeAnswer | null> {
  const askedAt = Date.now();
  try {
    const response = await realFetch(`${API_BASE}/api/system-upgrade`, { cache: "no-store", headers: testerHeader(), signal: AbortSignal.timeout(ASK_LIMIT_MS) });
    if (!response.ok) return null;
    last = readAnswer((await response.json()) as Record<string, unknown>, askedAt);
    return last;
  } catch {
    return null; // no connection, or an API from before the switch: the last answer stays
  }
}

/** Asks now, or joins the question already on its way. Null = no answer. */
export function askNow(): Promise<UpgradeAnswer | null> {
  asking ??= askOnce().finally(() => {
    asking = null;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => { if (document.visibilityState === "visible") void askNow(); }, refusedAt !== null && last?.state !== "closed" ? ASK_SOONER_MS : ASK_EVERY_MS);
    tell();
  });
  return asking;
}

// ── the page's own requests ─────────────────────────────────────────────────

function whenOpen(): Promise<void> {
  if (!opening) {
    let open = () => {};
    const promise = new Promise<void>((go) => { open = go; });
    opening = { promise, open };
  }
  return opening.promise;
}

/** A request was refused for maintenance: here, or in the frame this page shows. */
export function wasRefused(byPerson: boolean): void {
  refusedAt = Date.now();
  if (byPerson) saveRefused = true;
  tell();
  refusals.forEach((hear) => hear(byPerson));
  void askNow();
}
const refusals = new Set<(byPerson: boolean) => void>();
export const onRefused = (hear: (byPerson: boolean) => void): void => void refusals.add(hear);

const pressedJustNow = (): boolean => (navigator as { userActivation?: UserActivation }).userActivation?.isActive ?? true;

/**
 * Wraps the page's requests to the API. A read refused for maintenance waits behind the cover and is asked
 * again on opening, so no page shows an error; a refused save comes back at once and is never repeated.
 */
export function startUpgradeState(): void {
  const before = window.fetch.bind(window);
  realFetch = before;
  window.fetch = async (input, init) => {
    const address = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    if (!address.startsWith(`${API_BASE}/`)) return before(input, init);
    const method = (init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();
    const reading = method === "GET" || method === "HEAD";
    const send = (signal?: null) => {
      const tester = testerHeader();
      if (!tester[TESTER_HEADER] && signal === undefined) return before(input, init);
      const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined));
      for (const [k, v] of Object.entries(tester)) headers.set(k, v);
      return before(input, { ...init, headers, ...(signal === null ? { signal } : {}) });
    };
    const repeatable = reading || REPEATABLE.test(address);
    const byPerson = !repeatable && pressedJustNow();
    if (!reading) sending++;
    let response: Response;
    try { response = await send(); }
    finally { if (!reading) { sending--; savedAt = performance.now(); } }
    if (!response.headers.has(HEADER)) return response;
    wasRefused(byPerson);
    if (!repeatable) return response;
    await whenOpen();
    return send(null);
  };
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") void askNow(); });
  window.addEventListener("focus", () => void askNow());
  void askNow();
}

// ── tester ──────────────────────────────────────────────────────────────────

// In a header, not a cookie: the API is at another address than the page.
let testerCode: string | null = null;
function testerHeader(): Record<string, string> {
  if (testerCode === null) { try { testerCode = sessionStorage.getItem(TESTER_KEY) ?? ""; } catch { testerCode = ""; } }
  return testerCode ? { [TESTER_HEADER]: testerCode } : {};
}
export function keepTesterCode(code: string): void {
  storeTesterCode(encodeURI(code).slice(0, 200));
}
function storeTesterCode(code: string): void {
  testerCode = code;
  try { sessionStorage.setItem(TESTER_KEY, code); } catch { /* kept for this page only */ }
  tell();
}
export const testerCodeNow = (): string => testerHeader()[TESTER_HEADER] ?? "";
/** The code as another page of Carres already keeps it. */
export function takeTesterCode(kept: string): void {
  if (kept === testerCodeNow() || !/^[\x21-\x7e]{0,200}$/.test(kept)) return;
  storeTesterCode(kept);
  void askNow();
}
export const dropTesterCode = (): void => keepTesterCode("");

/** For tests: forget everything. */
export function resetUpgradeState(): void {
  refusedAt = closedAs = reopenedAt = null;
  covered = saveRefused = false;
  opening = last = null;
  savedAt = -Infinity;
}
