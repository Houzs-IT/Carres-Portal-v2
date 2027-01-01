// The lists behind Carres's 5-minute health report (services/healthHub.ts), for the Houzs IT Hub:
// POST /api/v1/sys/health/details, field names as in the hub's docs/system-api.md.
//
// A part that was not read says "not_measured", never "ok". Every database read here stops by itself after
// 2 seconds, and none is made while the database is slow. What looks at whole tables is kept in
// SESSION_CACHE and read again once an hour (outside services) or once a night (stock check, largest tables).
// No name, email address, phone number or amount is sent: a person is a staff number.
import { sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { getSupabaseService, isSupabaseConfigured } from "../db/supabase";
import { LONG_TX_WARNING_SECONDS, readDatabaseLoad, type DatabaseLoad } from "../routes/systemHealthDatabase";
import { failedLoginsSummary } from "../routes/systemHealthLogins";
import { readServices, type ServiceRow } from "../routes/systemHealthServices";
import { reconcileLedger } from "../scm/lib/reconcile-ledger";
import type { Env } from "../types";
import type { HealthCheck, HealthStatus, HubHealthReport } from "./healthHub";
import { GB, type JobRow, type QueueRow } from "./healthMeasures";
import { scrubError } from "./serviceHealth";
import { sessionSigningSecret } from "./session-pass";

export type DetailStatus = HealthStatus | "not_measured";
type Row = Record<string, string | number | boolean | null>;
type StatusRow = Row & { status: DetailStatus };
export interface DetailSection {
  status: DetailStatus;
  summary: string;
  read_at: string | null;
  total: number;
  rows: Row[];
}

/** A database that answers slower than this is asked nothing more. */
const SLOW_MS = 1_000;
const READ_TIMEOUT = "2s";
const ALL_READS_MS = 25_000;
const ROWS_MAX = 100;
const HOUR_MS = 3_600_000;
/** 02:00 to 05:00 in Malaysia. */
const NIGHT_HOURS_UTC = [18, 19, 20];

const RANKS: Record<DetailStatus, number> = { off: 0, ok: 1, not_measured: 2, warning: 3, critical: 4 };
const worst = (rows: StatusRow[]) => rows.reduce<DetailStatus>((a, r) => (RANKS[r.status] > RANKS[a] ? r.status : a), "off");
const worstFirst = (rows: StatusRow[]) => [...rows].sort((a, b) => RANKS[b.status] - RANKS[a.status]);
const isWrong = (r: StatusRow) => r.status === "warning" || r.status === "critical";
const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const unread = (summary: string): DetailSection => ({ status: "not_measured", summary, read_at: null, total: 0, rows: [] });
const errText = (e: unknown) => scrubError(e instanceof Error ? e.message : e) ?? "failed";
const size = (bytes: number) => (bytes >= GB ? `${(bytes / GB).toFixed(1)} GB` : `${Math.round(bytes / 1024 ** 2)} MB`);
const iso = (v: unknown) => (v == null ? null : new Date(v as string).toISOString());

/** Error words without what points at a person or a record. */
export function hidePersonal(text: string | null): string {
  return (scrubError(text) ?? "")
    .replace(/[^\s@<>"']+@[^\s@<>"']+/g, "[email]")
    .replace(/\/(?!v\d+\b)[^\s/?"']*\d[^\s/?"']*/g, "/:id")
    .replace(/(?<![\w-])\+?\d(?:[ -]?\d){8,}(?![\w-])/g, "[number]");
}

export function shortAddress(ip: string): string {
  return ip.includes(":") ? `${ip.split(":").slice(0, 3).join(":")}:*` : ip.replace(/\.\d+$/, ".*");
}

// ── Sections (pure) ────────────────────────────────────────────────────────

export function jobsSection(jobs: JobRow[] | null, readAt: string): DetailSection {
  if (!jobs) return unread("The background jobs could not be read");
  const rows = jobs.map((j): StatusRow => ({
    name: j.job,
    status: j.verdict,
    note: [
      j.reason,
      j.last_status === "error" ? hidePersonal(j.last_error) : "",
      j.runs_24h ? `${count(j.runs_24h, "run")} in 24 hours${j.failures_24h ? `, ${j.failures_24h} failed` : ""}${j.duration_ms === null ? "" : `, the last took ${(j.duration_ms / 1000).toFixed(1)} s`}` : "",
    ].filter(Boolean).join(". "),
    last_at: j.last_start,
    last_good_at: j.last_good_at,
  }));
  const wrong = rows.filter(isWrong).length;
  return { status: worst(rows), summary: wrong ? `${wrong} of ${count(rows.length, "job")} failed, late or slow` : `${count(rows.length, "job")} on time`, read_at: readAt, total: rows.length, rows: worstFirst(rows).slice(0, ROWS_MAX) };
}

/** `slipScans7d`: order slips that could not be read in 7 days, which the 24-hour queue count forgets. */
export function transfersSection(queues: QueueRow[] | null, slipScans7d: number | null, readAt: string): DetailSection {
  if (!queues) return unread("The waiting transfers could not be read");
  const rows = queues.map((q): StatusRow => {
    const base = { key: q.name, label: q.label, handled_by: "IT", can_close: false };
    if (!q.ok) return { ...base, status: "not_measured", note: "Could not be read", open: null };
    const slips = q.name === "scan_jobs" && slipScans7d ? `${count(slipScans7d, "order slip")} could not be read in 7 days` : "";
    return { ...base, status: q.verdict, note: [q.reason, slips].filter(Boolean).join(". "), open: q.failed, waiting: q.waiting, oldest_waiting_min: q.oldest_waiting_min, failed: q.failed };
  });
  const wrong = rows.filter(isWrong).length;
  return { status: worst(rows), summary: wrong ? `${wrong} of ${count(rows.length, "transfer")} waiting too long or failed` : `${count(rows.length, "transfer")}, none stuck`, read_at: readAt, total: rows.length, rows: worstFirst(rows) };
}

export type KeptTables = Array<{ name: string; bytes: number }>;

export function databaseSection(answerMs: number | null, load: DatabaseLoad | null, tables: Kept<KeptTables> | null, readAt: string): DetailSection {
  if (!load) return unread("Not read: the database is down or slow");
  const rows: StatusRow[] = [];
  const add = (name: string, m: { ok: true; verdict: HealthStatus } | { ok: false }, value: string, note = "") =>
    rows.push({ name, status: m.ok ? m.verdict : "not_measured", value: m.ok ? value : "", note: m.ok ? note : "Could not be read", read_at: readAt });
  const { longTransactions: long, lockWaits: locks, connections, databaseSize, tempFiles } = load;
  const hidden = long.ok && long.hiddenSessions ? `${count(long.hiddenSessions, "connection")} could not be looked into, so there may be more` : "";
  add("Answer time", answerMs === null ? { ok: false } : { ok: true, verdict: "ok" }, `${answerMs} ms`);
  add("Connections in use", connections, connections.ok ? `${connections.value} of ${connections.limit}` : "");
  add("Waiting for each other", locks, locks.ok ? String(locks.value) : "", locks.ok && locks.longestWaitSeconds ? `The longest waits ${Math.round(locks.longestWaitSeconds)} s` : "");
  add(`Questions open over ${LONG_TX_WARNING_SECONDS} seconds`, long, long.ok ? String(long.value) : "", hidden);
  // The question itself can carry a customer's details, so only its age and its first word leave.
  for (const s of long.ok ? long.sessions : []) {
    rows.push({ name: "Long question", status: "warning", value: `${Math.round(s.seconds)} s`, note: /^\s*(\w+)/.exec(s.query ?? "")?.[1]?.toUpperCase() ?? "", read_at: readAt });
  }
  add("Size", databaseSize, databaseSize.ok ? size(databaseSize.value) : "", databaseSize.ok ? databaseSize.threshold : "");
  add("Work files on disk", tempFiles, tempFiles.ok ? size(tempFiles.value) : "", tempFiles.ok ? `Since ${tempFiles.statsReset?.slice(0, 10) ?? "the start"}` : "");
  rows.push({ name: "Memory", status: "not_measured", value: "", note: "Carres cannot read it. Supabase shows it", read_at: null });
  for (const t of tables?.value ?? []) rows.push({ name: `Large table: ${t.name}`, status: "ok", value: size(t.bytes), note: "Read once a night", read_at: tables!.at });
  const wrong = rows.filter(isWrong);
  return {
    status: worst(rows),
    summary: wrong[0] ? `${wrong[0].name}: ${wrong[0].value}` : `${databaseSize.ok ? size(databaseSize.value) : "Size not read"}${connections.ok ? `, ${connections.value} of ${connections.limit} connections` : ""}. Memory is not read`,
    read_at: readAt,
    total: rows.length,
    rows,
  };
}

const serviceStatus = (s: ServiceRow): DetailStatus => {
  if (!s.ok || s.status === "unknown" || s.status === "not_tracked") return "not_measured";
  return s.status === "not_tracked_yet" ? "off" : s.status;
};

/** Parts of Carres itself that answer or not, asked at every report. */
export type Probe = { name: string; status: DetailStatus; value: string; note: string };

export function servicesSection(kept: Kept<ServiceRow[]> | null, probes: Probe[], readAt: string): DetailSection {
  const rows: StatusRow[] = [
    ...probes.map((p) => ({ ...p, last_at: readAt })),
    ...(kept?.value ?? []).map((s): StatusRow => ({
      name: s.name,
      status: serviceStatus(s),
      value: !s.ok || s.attempts_24h === null ? "" : `${s.attempts_24h} in 24 hours, ${s.failures_24h ?? 0} failed`,
      note: s.ok ? [s.note, s.last_failure_at ? `Last failure ${s.last_failure_at.slice(0, 10)}: ${hidePersonal(s.last_error) || "no reason given"}` : ""].filter(Boolean).join(". ") : "Could not be read",
      last_at: s.last_success_at,
    })),
  ];
  if (!kept?.value) rows.push({ name: "Outside services", status: "not_measured", value: "", note: "Read once an hour, and not read yet", last_at: null });
  const wrong = rows.filter(isWrong);
  return {
    status: worst(rows),
    summary: wrong.length ? `${wrong.length} of ${count(rows.length, "service")}: ${wrong.map((r) => r.name).join(", ")}` : kept?.value ? "No service is failing" : "The outside services are not read yet",
    read_at: kept?.at ?? null,
    total: rows.length,
    rows: worstFirst(rows),
  };
}

type Logins = Awaited<ReturnType<typeof failedLoginsSummary>>;

export function signInsSection(logins: Logins | null, staffNumbers: Map<number, string>, readAt: string): DetailSection {
  if (!logins) return unread("The failed sign-ins could not be read");
  const who = (id: number | null) => (id === null ? "Unknown account" : staffNumbers.has(id) ? `Staff number ${staffNumbers.get(id)}` : `Account ${id} (no staff number)`);
  const rows = [
    ...logins.top_emails_24h.map((r) => ({ who: who(r.user_id == null ? null : Number(r.user_id)), kind: "Account", count: r.failures, last_at: iso(r.last_attempt_at) })),
    ...logins.top_ips_24h.map((r) => ({ who: shortAddress(r.ip ?? ""), kind: "Internet address", count: r.failures, last_at: iso(r.last_attempt_at) })),
  ];
  return {
    status: logins.verdict,
    summary: `${count(logins.failed_24h, "failed sign-in")} in 24 hours and ${logins.failed_7d} in 7 days, ${logins.rate_limited_24h} stopped for too many tries`,
    read_at: readAt,
    total: rows.length,
    rows,
  };
}

/** Documents that should have moved stock and did not, by kind of document. No document number leaves. */
export type StockCheck = Record<string, number>;
const STOCK_CHECK_GOOD_MS = 48 * HOUR_MS;

export function backupsSection(stock: Kept<StockCheck> | null, nowMs: number): DetailSection {
  const fresh = stock?.value && stock.at && nowMs - Date.parse(stock.at) < STOCK_CHECK_GOOD_MS ? stock.value : null;
  const kinds = Object.entries(fresh ?? {});
  const total = kinds.reduce((a, [, n]) => a + n, 0);
  const stockRow: StatusRow = {
    name: "Stock check",
    status: !fresh ? "not_measured" : total ? "warning" : "ok",
    note: !fresh ? "No good check in the last 2 nights"
      : total ? `${count(total, "document")} that should have moved stock did not: ${kinds.map(([k, n]) => `${k} ${n}`).join(", ")}. IT can list which ones at /api/scm/inventory/reconcile, company by company`
      : "Every document that should move stock did",
    last_at: stock?.at ?? null,
  };
  const rows: StatusRow[] = [stockRow, { name: "Daily copy of the database", status: "not_measured", note: "Carres does not check its copies yet", last_at: null }];
  return { status: worst(rows), summary: `Stock check: ${stockRow.note as string}`, read_at: stock?.at ?? null, total: rows.length, rows };
}

export type ErrorRead = { message: string; route: string; n: number; people: number; last_at: string; total: number; today: number };

export function errorsSection(found: ErrorRead[] | null, why: string, readAt: string): DetailSection {
  if (!found) return unread(why);
  const total = found[0]?.total ?? 0;
  const today = found[0]?.today ?? 0;
  return {
    status: today ? "warning" : "ok",
    summary: total ? `${count(total, "kind")} of error in 7 days, ${today} of them in the last 24 hours` : "No error in 7 days",
    read_at: readAt,
    total,
    rows: found.map((r) => ({
      kind: r.message.startsWith("[slow ") ? "Slow answer" : /^\[[^\]]*\] (GET|POST|PUT|PATCH|DELETE) /.test(r.message) ? "Request failed" : "Error on the page",
      place: hidePersonal(r.route) || "unknown page",
      message: hidePersonal(r.message),
      count: r.n,
      people: r.people,
      last_at: r.last_at,
    })),
  };
}

/** The card a list puts on the normal report, so that its problem is also told as an alert. Never red:
 *  the hub emails IT for a red card, and these lists are new. */
export function cardOf(key: string, label: string, wasRead: boolean, { status, summary }: Pick<DetailSection, "status" | "summary">): HealthCheck {
  if (!wasRead) return { key, label, value: "Not measured", status: "off", summary };
  const wrong = status === "warning" || status === "critical";
  return { key, label, value: wrong ? "Check" : "OK", status: wrong ? "warning" : "ok", summary };
}

// ── Reads ──────────────────────────────────────────────────────────────────

/** What is read now and then, with when it was last tried and when it last worked. */
export type Kept<T> = { tried: string; at: string | null; value: T | null };
const KEPT = { services: "health:outside-services", tables: "health:largest-tables", stock: "health:stock-check" };
const KEPT_SECONDS = 7 * 86_400;

async function readKept<T>(env: Env, key: string): Promise<Kept<T> | null> {
  try {
    return (await env.SESSION_CACHE?.get<Kept<T>>(key, "json")) ?? null;
  } catch (e) {
    console.error(`[health-hub] ${key}: ${errText(e)}`);
    return null;
  }
}

/** Reads again and keeps the answer. A read that fails keeps the last good one and waits an hour. */
async function refresh<T>(env: Env, key: string, kept: Kept<T> | null, everyMs: number, nowMs: number, read: () => Promise<T>): Promise<void> {
  if (!env.SESSION_CACHE || (kept?.at && nowMs - Date.parse(kept.at) < everyMs) || (kept && nowMs - Date.parse(kept.tried) < HOUR_MS - 5 * 60_000)) return;
  const tried = new Date(nowMs).toISOString();
  const keep = (k: Kept<T>) => env.SESSION_CACHE!.put(key, JSON.stringify(k), { expirationTtl: KEPT_SECONDS });
  try {
    // Written first: a read that is cut off must not start again five minutes later.
    await keep({ tried, at: kept?.at ?? null, value: kept?.value ?? null });
    await keep({ tried, at: tried, value: await read() });
  } catch (e) {
    console.error(`[health-hub] ${key}: ${errText(e)}`);
  }
}

async function limited<T>(db: DB, read: (tx: DB) => Promise<T>): Promise<T> {
  return db.transaction(async (tx) => {
    await tx.execute(sql`SET LOCAL statement_timeout = ${sql.raw(`'${READ_TIMEOUT}'`)}`);
    return read(tx as unknown as DB);
  });
}

// `today` leaves out slow answers and refusals for a missing right: listed, but not a fault of the system.
async function readErrors(db: DB, nowMs: number): Promise<ErrorRead[]> {
  const since = (days: number) => new Date(nowMs - days * 24 * HOUR_MS).toISOString();
  return [...await db.execute<ErrorRead>(sql`
    -- company-scope: IT health list across companies: page address, message and counts, no name
    WITH g AS (
      SELECT max(message) AS message, max(route) AS route, sum(count)::int AS n, count(DISTINCT user_id)::int AS people, max(last_seen_at) AS last_at
        FROM public.client_errors WHERE last_seen_at >= ${since(7)} GROUP BY dedup_hash
    )
    SELECT left(message, 300) AS message, route, n, people, last_at, count(*) OVER ()::int AS total,
           count(*) FILTER (WHERE last_at >= ${since(1)} AND message NOT LIKE '[slow %' AND message NOT LIKE '[rbac 403]%') OVER ()::int AS today
      FROM g ORDER BY message LIKE '[slow %', n DESC LIMIT ${ROWS_MAX}`)];
}

async function readStaffNumbers(db: DB, logins: Logins): Promise<Map<number, string>> {
  const ids = [...new Set(logins.top_emails_24h.flatMap((r) => (r.user_id == null ? [] : [Number(r.user_id)])))];
  if (!ids.length) return new Map();
  const found = await db.execute<{ user_id: number; emp_no: string }>(sql`
    -- company-scope: IT health: staff numbers of the accounts with failed sign-ins, any company
    SELECT user_id, min(emp_no) AS emp_no FROM public.hr_employees
     WHERE user_id IN (${sql.join(ids.map((id) => sql`${id}`), sql`, `)}) GROUP BY user_id`);
  return new Map([...found].map((r) => [Number(r.user_id), r.emp_no]));
}

async function readSlipScans7d(db: DB): Promise<number> {
  // company-scope: system-wide count for IT health, no row data returned.
  const [r] = await db.execute<{ n: number }>(sql`
    SELECT count(*)::int AS n FROM scm.scan_jobs
     WHERE document_type = 'SO' AND status = 'error' AND created_at > now() - interval '7 days'`);
  return r!.n;
}

async function probe(name: string, setUp: boolean, ask: () => Promise<unknown>): Promise<Probe> {
  if (!setUp) return { name, status: "off", value: "", note: "Not set up" };
  const t0 = Date.now();
  try {
    await ask();
    return { name, status: "ok", value: `${Date.now() - t0} ms`, note: "" };
  } catch (e) {
    return { name, status: "warning", value: "Did not answer", note: hidePersonal(e instanceof Error ? e.message : String(e)) };
  }
}

async function readProbes(env: Env): Promise<Probe[]> {
  const signed = sessionSigningSecret(env) !== null;
  return [
    await probe("File storage (slips and photos)", !!env.SO_ITEM_PHOTOS, () => env.SO_ITEM_PHOTOS!.head("health:probe")),
    await probe("Short-term memory (sign-ins, lists)", !!env.SESSION_CACHE, () => env.SESSION_CACHE!.get("health:probe")),
    await probe("Supply chain data", isSupabaseConfigured(env), async () => {
      const { error } = await getSupabaseService(env).from("suppliers").select("id").limit(1);
      if (error) throw new Error(error.message);
    }),
    { name: "Fast sign-in check", status: signed ? "ok" : "off", value: signed ? "On" : "Off", note: signed ? "" : "Every request reads the person's rights from the database again" },
  ];
}

/** Never hangs the report: a part that takes too long is given up and said as not read. */
export async function within<T>(ms: number, run: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([run, new Promise<never>((_, no) => { timer = setTimeout(() => no(new Error(`took over ${ms / 1000} s`)), ms); })]);
  } finally {
    clearTimeout(timer ?? null);
  }
}

export type HealthDetails = { cards: HealthCheck[]; body: { time: string; sections: Record<string, DetailSection> } };

async function readDetails(env: Env, db: DB | null, report: HubHealthReport, jobs: JobRow[] | null, queues: QueueRow[] | null, nowMs: number): Promise<HealthDetails> {
  const readAt = new Date(nowMs).toISOString();
  const calm = db !== null && isCalm(report);
  const ask = async <T,>(what: string, read: (d: DB) => Promise<T>): Promise<T | null> => {
    if (!calm) return null;
    try {
      return await read(db);
    } catch (e) {
      console.error(`[health-hub] details, ${what}: ${errText(e)}`);
      return null;
    }
  };
  const load = await ask("database load", (d) => readDatabaseLoad(d, false, READ_TIMEOUT));
  const logins = await ask("sign-ins", (d) => limited(d, failedLoginsSummary));
  const staffNumbers = logins && await ask("staff numbers", (d) => limited(d, (tx) => readStaffNumbers(tx, logins)));
  const errors = await ask("errors", (d) => limited(d, (tx) => readErrors(tx, nowMs)));
  const slipScans = await ask("slip scans", (d) => limited(d, readSlipScans7d));
  const services = await readKept<ServiceRow[]>(env, KEPT.services);
  const sections = {
    jobs: jobsSection(jobs, readAt),
    transfers: transfersSection(queues, slipScans, readAt),
    transfer_items: unread("Carres sends how many, not which ones"),
    errors: errorsSection(errors, calm ? "The errors could not be read" : "Not read: the database is down or slow", readAt),
    backups: backupsSection(await readKept<StockCheck>(env, KEPT.stock), nowMs),
    database: databaseSection(report.db.ok ? report.db.latency_ms : null, load, await readKept<KeptTables>(env, KEPT.tables), readAt),
    services: servicesSection(services, await readProbes(env), readAt),
    sign_ins: signInsSection(logins, staffNumbers ?? new Map<number, string>(), readAt),
  };
  const stock = sections.backups.rows[0] as StatusRow;
  return {
    cards: [
      // The hub files the key "crashes" under its Errors light.
      cardOf("crashes", "Errors staff met", errors !== null, sections.errors),
      cardOf("db_load", "Database load", load !== null, sections.database),
      cardOf("services", "Services", !!services?.value, sections.services),
      cardOf("logins", "Failed sign-ins", logins !== null, sections.sign_ins),
      cardOf("stock_check", "Stock check", stock.status !== "not_measured", { status: stock.status, summary: String(stock.note) }),
    ],
    body: { time: readAt, sections },
  };
}

const isCalm = (report: HubHealthReport) => report.db.ok && report.db.latency_ms < SLOW_MS;

/** The lists, or null when they could not be made: the report then goes without them. */
export async function buildHealthDetails(env: Env, db: DB | null, report: HubHealthReport, jobs: JobRow[] | null, queues: QueueRow[] | null, nowMs: number): Promise<HealthDetails | null> {
  try {
    return await within(ALL_READS_MS, readDetails(env, db, report, jobs, queues, nowMs));
  } catch (e) {
    console.error(`[health-hub] details: ${errText(e)}`);
    return null;
  }
}

/** Once the report is out: what is read by the hour or by the night, for the next reports. */
export async function refreshKept(env: Env, db: DB | null, report: HubHealthReport, nowMs: number): Promise<void> {
  if (!db || !env.SESSION_CACHE || !isCalm(report)) return;
  await refresh(env, KEPT.services, await readKept<ServiceRow[]>(env, KEPT.services), HOUR_MS - 5 * 60_000, nowMs, () => readServices(db, READ_TIMEOUT));
  if (!NIGHT_HOURS_UTC.includes(new Date(nowMs).getUTCHours())) return;
  await refresh(env, KEPT.tables, await readKept<KeptTables>(env, KEPT.tables), 12 * HOUR_MS, nowMs, async () => {
    const { databaseSize } = await readDatabaseLoad(db, true, "5s");
    if (!databaseSize.ok) throw new Error(databaseSize.error);
    return databaseSize.largestTables;
  });
  if (!isSupabaseConfigured(env)) return;
  await refresh(env, KEPT.stock, await readKept<StockCheck>(env, KEPT.stock), 12 * HOUR_MS, nowMs, async () => {
    // null = every company, on purpose: the check is about the system, and only counts leave.
    const { issues } = await within(60_000, reconcileLedger(getSupabaseService(env), null));
    const kinds: StockCheck = {};
    for (const i of issues) kinds[i.docType] = (kinds[i.docType] ?? 0) + 1;
    return kinds;
  });
}
