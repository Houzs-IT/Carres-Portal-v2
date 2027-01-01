import type { SupabaseClient } from "@supabase/supabase-js";
import type { Bindings } from "../types";
import { adminClient } from "./supabase";

/**
 * The health report the portal sends the Houzs IT Hub every 5 minutes (src/index.ts, the 5-minute cron).
 *
 * The hub files a check under a signal by the words in its key: `db_speed` is speed, `requests_24h` load, `errors_24h`
 * errors, `db_size` capacity. Rename a key and its signal silently goes back to "not watched".
 *
 * Only counts, times and fixed sentences leave: no person, order, dealer or message. A report that cannot be sent
 * costs the portal nothing but a log line.
 */
type Status = "ok" | "warning" | "critical" | "off";
export type HealthCheck = { key: string; label: string; value: string; status: Status; summary: string };
export type HealthProblem = { at: string; what: string; where: string | null; error: string | null };
export type HealthReport = {
  ok: boolean;
  time: string;
  db: { ok: boolean; latency_ms: number };
  counts: Record<string, number>;
  checks: HealthCheck[];
  problems: HealthProblem[];
};
export type Fault = { at: string; method: string; path: string; status: number };
/** `null` is "could not be measured", never zero. */
export type HealthFacts = {
  time: string;
  db: { ok: boolean; latency_ms: number };
  written24h: number | null;
  faults24h: number | null;
  latestFaults: Fault[];
  databaseBytes: number | null;
};

const HUB_TIMEOUT_MS = 10_000;
const SLOW_MS = 2000;
/** The hub's own limits for every system: any server error warns, more than 10 in 24 h is serious; 6 GB warns. */
const FAULTS_SERIOUS = 10;
const SIZE_WARNING_GB = 6;
const KEEP_FAULTS_DAYS = 30;
const LATEST_FAULTS = 20;
const DAY_MS = 24 * 60 * 60 * 1000;

const notMeasured = (key: string, label: string, summary: string): HealthCheck => ({ key, label, value: "Not measured", status: "off", summary });

export function buildHealthReport(facts: HealthFacts): HealthReport {
  const { db, written24h, faults24h, databaseBytes } = facts;
  const slow = db.latency_ms >= SLOW_MS;
  const gb = databaseBytes === null ? null : databaseBytes / 1024 ** 3;
  const checks: HealthCheck[] = [
    db.ok
      ? { key: "db_speed", label: "Database answer time", value: `${db.latency_ms} ms`, status: slow ? "warning" : "ok", summary: "How long one small read took just now." }
      : { key: "db_speed", label: "Database answer time", value: "No answer", status: "critical", summary: "The database did not answer. Nothing can be read or saved." },
    written24h === null
      ? notMeasured("requests_24h", "Work written in 24 h", "Could not be counted this time.")
      : { key: "requests_24h", label: "Work written in 24 h", value: String(written24h), status: "ok", summary: "Orders, payments and invoices written in 24 hours. Page views are not counted." },
    faults24h === null
      ? notMeasured("errors_24h", "Server errors in 24 h", "Failed requests are not recorded yet.")
      : { key: "errors_24h", label: "Server errors in 24 h", value: String(faults24h), status: faults24h > FAULTS_SERIOUS ? "critical" : faults24h > 0 ? "warning" : "ok", summary: "Requests the portal failed to answer." },
    gb === null
      ? notMeasured("db_size", "Database size", "The database cannot be asked for its size yet.")
      : { key: "db_size", label: "Database size", value: `${gb.toFixed(2)} GB`, status: gb >= SIZE_WARNING_GB ? "warning" : "ok", summary: `Warns from ${SIZE_WARNING_GB} GB.` },
  ];
  const counts: Record<string, number> = {};
  if (written24h !== null) counts.written_24h = written24h;
  if (faults24h !== null) counts.errors_24h = faults24h;
  return {
    ok: !checks.some((check) => check.status === "critical"),
    time: facts.time,
    db,
    counts,
    checks,
    problems: facts.latestFaults.map((fault) => ({
      at: fault.at, what: "A request was not answered", where: `${fault.method} ${fault.path}`, error: `Status ${fault.status}`,
    })),
  };
}

/** The address with every id masked, so a fault never names an order, a person or a link's token. */
export function maskedPath(path: string): string {
  return path.split("/").map((part) => (/^[a-z][a-z_-]*$/.test(part) && part.length <= 40 ? part : part === "" ? "" : ":id")).join("/").slice(0, 200);
}

/** 501 and 503 are this API saying that something is not set up, not a fault. */
export const isFault = (status: number): boolean => status >= 500 && status !== 501 && status !== 503;

/** Best effort: before migration 0784 there is no table, and a failed write must never touch the answer. */
export async function recordFault(env: Bindings, method: string, path: string, status: number): Promise<void> {
  try {
    await adminClient(env).from("api_faults").insert({ method, path: maskedPath(path), status });
  } catch {
    // The request already has its answer; a fault that cannot be stored is only missing from the count.
  }
}

/** Writes a failed answer down after the reply has gone. Without an execution context (a test) nothing is written. */
export function countFault(env: Bindings, request: Request, status: number, ctx: ExecutionContext | undefined): void {
  if (ctx && isFault(status)) ctx.waitUntil(recordFault(env, request.method, new URL(request.url).pathname, status));
}

async function countSince(db: SupabaseClient, table: string, since: string): Promise<number | null> {
  const { count, error } = await db.from(table).select("id", { count: "exact", head: true }).gte("created_at", since);
  return error ? null : count;
}

export async function measureHealth(db: SupabaseClient, now = new Date()): Promise<HealthReport> {
  const since = new Date(now.getTime() - DAY_MS).toISOString();
  const started = Date.now();
  const probe = await db.from("app_users").select("id").limit(1);
  const dbState = { ok: !probe.error, latency_ms: Date.now() - started };
  const [written, faults, size] = await Promise.all([
    Promise.all(["orders", "payments", "invoices"].map((table) => countSince(db, table, since))),
    db.from("api_faults").select("at, method, path, status", { count: "exact" }).gte("at", since).order("at", { ascending: false }).limit(LATEST_FAULTS),
    db.rpc("health_database_bytes"),
  ]);
  const counted = written.flatMap((count) => (count === null ? [] : [count]));
  return buildHealthReport({
    time: now.toISOString(),
    db: dbState,
    written24h: counted.length === written.length ? counted.reduce((sum, count) => sum + count, 0) : null,
    faults24h: faults.error ? null : faults.count,
    latestFaults: faults.error ? [] : ((faults.data ?? []) as Fault[]),
    databaseBytes: size.error || size.data === null ? null : Number(size.data),
  });
}

export type SendResult = "not_configured" | "sent" | "refused" | "unreachable";

const hubOf = (env: Bindings): { url: string; key: string } | null => {
  const url = (env.IT_HUB_URL ?? "").trim().replace(/\/+$/, "");
  const key = (env.IT_HUB_API_KEY ?? "").trim();
  return url && key ? { url, key } : null;
};

async function post(hub: { url: string; key: string }, report: Omit<HealthReport, "db">): Promise<Response> {
  return fetch(`${hub.url}/api/v1/sys/health`, {
    method: "POST",
    headers: { Authorization: `Bearer ${hub.key}`, "Content-Type": "application/json" },
    body: JSON.stringify(report),
    signal: AbortSignal.timeout(HUB_TIMEOUT_MS),
  });
}

/** Off until both secrets are set. Never throws. */
export async function sendHealthReport(env: Bindings): Promise<SendResult> {
  const hub = hubOf(env);
  if (!hub) return "not_configured";
  try {
    const db = adminClient(env);
    const answer = await post(hub, await measureHealth(db));
    await db.from("api_faults").delete().lt("at", new Date(Date.now() - KEEP_FAULTS_DAYS * DAY_MS).toISOString());
    if (answer.ok) return "sent";
    console.error(`[health hub] refused with ${answer.status}`);
    return "refused";
  } catch (e) {
    console.error("[health hub]", e instanceof Error ? e.message : e);
    return "unreachable";
  }
}

/**
 * The report while the maintenance switch has Carres closed: the database is not asked, and nothing shows green.
 * It is still sent, because the switch quiets the hub's CARRES row only: a silent portal (CPOS) would be raised as a
 * system that stopped. Never throws.
 */
export async function sendClosedReport(env: Bindings, now = new Date()): Promise<SendResult> {
  const hub = hubOf(env);
  if (!hub) return "not_configured";
  const why = "Closed for maintenance. Nothing was read.";
  try {
    const answer = await post(hub, {
      ok: true,
      time: now.toISOString(),
      counts: {},
      checks: [
        notMeasured("db_speed", "Database answer time", why),
        notMeasured("requests_24h", "Work written in 24 h", why),
        notMeasured("errors_24h", "Server errors in 24 h", why),
        notMeasured("db_size", "Database size", why),
      ],
      problems: [],
    });
    return answer.ok ? "sent" : "refused";
  } catch (e) {
    console.error("[health hub]", e instanceof Error ? e.message : e);
    return "unreachable";
  }
}
