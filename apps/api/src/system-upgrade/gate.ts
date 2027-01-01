// Carres only (not part of Houzs's code). The same file twice: engine/backend/src/carres/upgrade/gate.ts and
// apps/api/src/system-upgrade/gate.ts; apps/web/src/systemUpgrade/copies.test.ts keeps them equal.
//
// The outermost door of a Carres server, in front of every route: while the maintenance switch in the IT Hub is on,
// nothing behind it runs and the database is not used. Off unless someone switches it on there.
// docs/ENGINEERING.md "Maintenance switch" says what stays open and why.
import { FRESH_MS, SAVE_TRUSTS_MS, announced, reopenedLately, upgradeCode, upgradeStatus, type KeepAlive, type UpgradeEnv, type UpgradeStatus } from "./state";

export const UPGRADE_HEADER = "X-System-Upgrade";
export const TESTER_HEADER = "X-Tester-Pass";
export const REFUSED_WORDS =
  "The system is under maintenance. This press was not accepted. If you already pressed Save before this message, check the list first.";

const STATUS_PATH = "/api/system-upgrade";
const KICK_EVERY_MS = 30_000;
let kickedAt = 0;

export interface GateOptions {
  keepAlive: KeepAlive | null;
  /** The browser address allowed to read the answer, or null. */
  origin: (origin: string) => string | null | undefined;
  /** Answered as always: no staff data, a release check, or a caller whose own server already decided. */
  alwaysOpen: (request: Request, path: string) => boolean;
  /** What is not set up, and how much is waiting. */
  detail: (code: string | null) => Promise<{ missing: string[]; held: number | null; failed: number | null }>;
  /** Work left by the maintenance, started by the first page that hears "open". */
  afterOpening: (() => Promise<unknown>) | null;
  /** Keeps an outside item instead of refusing it, and says so; null = not one, or it could not be kept. */
  keep: ((request: Request, path: string, code: string, status: UpgradeStatus) => Promise<unknown>) | null;
}

export const isRead = (request: Request): boolean => request.method === "GET" || request.method === "HEAD";

/** The code only opens this door, for this window: the tester still signs in as usual. */
async function isTester(request: Request, status: UpgradeStatus): Promise<boolean> {
  const hash = status.window?.testerHash;
  const pass = (request.headers.get(TESTER_HEADER) ?? "").trim();
  if (!hash || !pass || pass.length > 200) return false;
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pass)));
  let diff = 0;
  digest.forEach((b, i) => (diff |= b ^ parseInt(hash.slice(i * 2, i * 2 + 2), 16)));
  return diff === 0;
}

function answer(request: Request, o: GateOptions, status: number, body: unknown, extra: Record<string, string> = {}): Response {
  const origin = request.headers.get("Origin");
  const allowed = origin ? o.origin(origin) : null;
  return new Response(request.method === "HEAD" ? null : JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff",
      "Access-Control-Expose-Headers": UPGRADE_HEADER, Vary: "Origin",
      ...(allowed ? { "Access-Control-Allow-Origin": allowed } : {}),
      ...extra,
    },
  });
}

const iso = (at: number | null | undefined) => (at == null ? null : new Date(at).toISOString());

async function detail(o: GateOptions, code: string | null): Promise<Record<string, unknown>> {
  const { missing, held, failed } = await o.detail(code);
  const all = [...(code ? [] : ["The server does not know which system it is (SYSTEM_UPGRADE_CODE)."]), ...missing];
  return { ready: all.length === 0, missing: all, held, failed };
}

async function ownStatus(request: Request, url: URL, env: UpgradeEnv, o: GateOptions): Promise<Response> {
  const code = upgradeCode(env);
  const full = url.searchParams.get("detail") === "1";
  const status: UpgradeStatus = code ? await upgradeStatus(env, code, o.keepAlive, full ? 0 : FRESH_MS) : { phase: "open", window: null, forcedOpen: false, forcedOpenUntil: null };
  const shown = status.phase === "open" ? null : status.window;
  // Every open page asks this: the first to hear "open" gets the kept items put in, not the next timer.
  if (o.afterOpening && o.keepAlive && reopenedLately(status) && Date.now() - kickedAt >= KICK_EVERY_MS) {
    kickedAt = Date.now();
    o.keepAlive(o.afterOpening());
  }
  return answer(request, o, 200, {
    state: status.phase,
    covered: code !== null,
    forcedOpen: status.forcedOpen,
    forcedOpenUntil: iso(status.forcedOpenUntil),
    changedAt: status.window?.changedAt ?? null,
    windowId: shown?.windowId ?? null,
    now: new Date().toISOString(),
    startsAt: iso(shown?.startsAt),
    serverClosesAt: iso(shown?.serverClosesAt),
    expectedEndAt: shown?.expectedEndAt ?? null,
    note: shown ? { en: shown.note, zh: "" } : null,
    ...announced(status, Date.now()),
    tester: await isTester(request, status),
    ...(full ? await detail(o, code) : {}),
  });
}

/** Answers the request itself (status address, kept item, refusal), or null to let it through. */
export async function systemUpgradeGate(request: Request, env: UpgradeEnv, o: GateOptions): Promise<Response | null> {
  const url = new URL(request.url);
  const path = url.pathname;
  if (path === STATUS_PATH && isRead(request)) return ownStatus(request, url, env, o);
  if (request.method === "OPTIONS" || o.alwaysOpen(request, path)) return null;
  const code = upgradeCode(env);
  if (!code) return null;
  const status = await upgradeStatus(env, code, o.keepAlive, isRead(request) ? Infinity : SAVE_TRUSTS_MS);
  if (status.phase === "closed" && (await isTester(request, status))) return null;
  const kept = await o.keep?.(request, path, code, status);
  if (kept) return answer(request, o, 200, kept);
  if (status.phase !== "closed") return null;
  return answer(request, o, 503, { error: REFUSED_WORDS, message: REFUSED_WORDS, code: "SYSTEM_UPGRADE", expectedEndAt: status.window?.expectedEndAt ?? null }, { "Retry-After": "60", [UPGRADE_HEADER]: "closed" });
}
