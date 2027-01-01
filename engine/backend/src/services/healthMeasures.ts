import { sql, type SQL } from "drizzle-orm";
import type { DB } from "../db/client";
import { AUTOCOUNT_PULL_JOBS, JOB_CADENCE_MIN, classifyJob, classifyQueue, type Verdict } from "./jobHealth";
import { isAutoCountSyncDisabled } from "./autocount";

// The measurements behind the System Health "Background jobs" and "Waiting
// queues" panels (routes/systemHealthJobs.ts), shared with the 5-minute report
// to the IT Hub (services/healthHub.ts) so the two can never disagree. Every
// read is a system-wide count with no row data.

const iso = (v: unknown) => (v == null ? null : new Date(v as string).toISOString());

export interface JobRow {
  job: string;
  cadence_min: number | null;
  last_start: string | null;
  last_status: "running" | "ok" | "error" | null;
  last_error: string | null;
  /** Newest run that went well in the last 7 days. */
  last_good_at: string | null;
  duration_ms: number | null;
  runs_24h: number;
  failures_24h: number;
  verdict: Verdict;
  reason: string;
}

/** Last run and verdict for every catalogued job and every job that has run.
 *  While the AutoCount sync is switched off its pulls are left out: not
 *  running is then what they are meant to do. */
export async function readJobs(
  db: DB,
  nowMs: number,
  env: { AUTOCOUNT_SYNC_DISABLED?: string },
): Promise<JobRow[]> {
  const rows = await db.execute<{
    job: string;
    started_at: string;
    status: "running" | "ok" | "error";
    error: string | null;
    duration_ms: number | null;
    runs_24h: number;
    failures_24h: number;
    median_ms: number | null;
    samples_7d: number;
    last_good_at: string | null;
  }>(sql`
    WITH last AS (
      SELECT DISTINCT ON (job) job, started_at, status, error, duration_ms
        FROM public.job_runs ORDER BY job, started_at DESC
    ), d24 AS (
      SELECT job, count(*)::int AS runs_24h, count(*) FILTER (WHERE status = 'error')::int AS failures_24h
        FROM public.job_runs WHERE started_at > now() - interval '24 hours' GROUP BY job
    ), d7 AS (
      SELECT job, percentile_cont(0.5) WITHIN GROUP (ORDER BY duration_ms)::float8 AS median_ms, count(duration_ms)::int AS samples_7d,
             max(started_at) FILTER (WHERE status = 'ok') AS last_good_at
        FROM public.job_runs
       WHERE started_at > now() - interval '7 days' GROUP BY job
    )
    SELECT l.job, l.started_at, l.status, left(l.error, 300) AS error, l.duration_ms,
           coalesce(d24.runs_24h, 0) AS runs_24h, coalesce(d24.failures_24h, 0) AS failures_24h,
           d7.median_ms, coalesce(d7.samples_7d, 0) AS samples_7d, d7.last_good_at
      FROM last l LEFT JOIN d24 USING (job) LEFT JOIN d7 USING (job)`);

  const byJob = new Map(rows.map((r) => [r.job, r]));
  const skip = new Set(isAutoCountSyncDisabled(env) ? AUTOCOUNT_PULL_JOBS : []);
  const names = [...new Set([...Object.keys(JOB_CADENCE_MIN), ...byJob.keys()])].filter((j) => !skip.has(j)).sort();
  return names.map((job) => {
    const r = byJob.get(job);
    const cadenceMin = JOB_CADENCE_MIN[job] ?? null;
    const lastStart = iso(r?.started_at);
    const { verdict, reason } = classifyJob({
      cadenceMin,
      lastStartMs: lastStart ? Date.parse(lastStart) : null,
      lastStatus: r?.status ?? null,
      lastDurationMs: r?.duration_ms ?? null,
      median7dMs: r?.median_ms ?? null,
      samples7d: r?.samples_7d ?? 0,
      failures24h: r?.failures_24h ?? 0,
      nowMs,
    });
    return {
      job,
      cadence_min: cadenceMin,
      last_start: lastStart,
      last_status: r?.status ?? null,
      last_error: r?.error ?? null,
      last_good_at: iso(r?.last_good_at),
      duration_ms: r?.duration_ms ?? null,
      runs_24h: r?.runs_24h ?? 0,
      failures_24h: r?.failures_24h ?? 0,
      verdict,
      reason,
    };
  });
}

// One statement per queue, each returning waiting / failed / oldest_s. "failed"
// is failures in the last 24h, except the allocation queue's DEAD row, which is
// a standing stop (not an event) and counts while it exists.
export const QUEUES: Array<{ name: string; label: string; query: SQL }> = [
  {
    name: "email_outbox",
    label: "Email outbox",
    // email_outbox has no updated_at, so a failure is dated by created_at.
    // company-scope: system-wide counts for IT health, no row data returned.
    query: sql`SELECT count(*) FILTER (WHERE status = 'pending')::int AS waiting,
                      count(*) FILTER (WHERE status = 'failed')::int AS failed,
                      extract(epoch FROM now() - min(created_at) FILTER (WHERE status = 'pending'))::int AS oldest_s
                 FROM public.email_outbox
                WHERE status = 'pending' OR (status = 'failed' AND created_at > now() - interval '24 hours')`,
  },
  {
    name: "autocount_outbox",
    label: "AutoCount write-back",
    // company-scope: system-wide counts for IT health, no row data returned.
    query: sql`SELECT count(*) FILTER (WHERE status = 'pending')::int AS waiting,
                      count(*) FILTER (WHERE status = 'failed')::int AS failed,
                      extract(epoch FROM now() - min(created_at) FILTER (WHERE status = 'pending'))::int AS oldest_s
                 FROM scm.autocount_outbox
                WHERE archived_at IS NULL
                  AND (status = 'pending' OR (status = 'failed' AND updated_at > now() - interval '24 hours'))`,
  },
  {
    name: "venture_portal_outbox",
    label: "Venture Portal feed",
    // While the feed is off (venture-portal-feed-flag.ts) orders wait on purpose,
    // so only failures count. shortcut: a per-company scope counts every
    // company's waiting rows; split by scope if one company is ever left out.
    // company-scope: system-wide counts for IT health, no row data returned.
    query: sql`WITH feed AS (
                 SELECT EXISTS (SELECT 1 FROM scm.app_config WHERE key = 'scm.venture_portal_feed'
                                  AND lower(trim(value)) NOT IN ('', 'off', '0', 'false')) AS feed_on
               )
               SELECT count(*) FILTER (WHERE status = 'pending' AND feed.feed_on)::int AS waiting,
                      count(*) FILTER (WHERE status = 'failed')::int AS failed,
                      extract(epoch FROM now() - min(created_at) FILTER (WHERE status = 'pending' AND feed.feed_on))::int AS oldest_s
                 FROM scm.venture_portal_outbox, feed
                WHERE status = 'pending' OR (status = 'failed' AND updated_at > now() - interval '24 hours')`,
  },
  {
    name: "sync_command",
    label: "Amendment commands (2990)",
    // SENT is in flight to 2990 and not finished, so it counts as waiting.
    // company-scope: system-wide counts for IT health, no row data returned.
    query: sql`SELECT count(*) FILTER (WHERE status IN ('PENDING', 'SENT'))::int AS waiting,
                      count(*) FILTER (WHERE status = 'FAILED')::int AS failed,
                      extract(epoch FROM now() - min(created_at) FILTER (WHERE status IN ('PENDING', 'SENT')))::int AS oldest_s
                 FROM scm.sync_command
                WHERE status IN ('PENDING', 'SENT')
                   OR (status = 'FAILED' AND completed_at > now() - interval '24 hours')`,
  },
  {
    name: "stock_allocation_recompute_queue",
    label: "Stock allocation recompute",
    // company-scope: a single GLOBAL row with no company column.
    query: sql`SELECT count(*) FILTER (WHERE state = 'PENDING')::int AS waiting,
                      count(*) FILTER (WHERE state = 'DEAD')::int AS failed,
                      extract(epoch FROM now() - min(requested_at) FILTER (WHERE state = 'PENDING'))::int AS oldest_s
                 FROM scm.stock_allocation_recompute_queue`,
  },
  {
    name: "scan_jobs",
    label: "Document scans (OCR)",
    // A scan is waiting while queued or running; its failure status is 'error'.
    // company-scope: system-wide counts for IT health, no row data returned.
    query: sql`SELECT count(*) FILTER (WHERE status IN ('queued', 'running'))::int AS waiting,
                      count(*) FILTER (WHERE status = 'error')::int AS failed,
                      extract(epoch FROM now() - min(created_at) FILTER (WHERE status IN ('queued', 'running')))::int AS oldest_s
                 FROM scm.scan_jobs
                WHERE status IN ('queued', 'running')
                   OR (status = 'error' AND updated_at > now() - interval '24 hours')`,
  },
];

export type QueueRow =
  | {
      name: string;
      label: string;
      ok: true;
      waiting: number;
      failed: number;
      oldest_waiting_min: number | null;
      verdict: Verdict;
      reason: string;
    }
  | { name: string; label: string; ok: false; error: string };

const errMsg = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Every queue, each on its own: one that cannot be read says so. */
export async function readQueues(db: DB): Promise<QueueRow[]> {
  return Promise.all(
    QUEUES.map(async ({ name, label, query }): Promise<QueueRow> => {
      try {
        // An aggregate with no GROUP BY always returns exactly one row.
        const [r] = await db.execute<{ waiting: number; failed: number; oldest_s: number | null }>(query);
        const oldestWaitingMin = r.oldest_s == null ? null : Math.round(r.oldest_s / 60);
        const failed = r.failed;
        return {
          name,
          label,
          ok: true,
          waiting: r.waiting,
          failed,
          oldest_waiting_min: oldestWaitingMin,
          ...classifyQueue({ oldestWaitingMin, failed }),
        };
      } catch (e) {
        return { name, label, ok: false, error: errMsg(e) };
      }
    }),
  );
}

/** Carres: the engine's disk grows by itself to 8 GB and stops there while the
 *  Supabase spend cap is on. The IT hub warns every system at the same 6 GB. */
export const DB_DISK_MAX_GB = 8;
export const DB_SIZE_WARNING_GB = 6;
export const GB = 1024 ** 3;

/** Carres: one verdict for the System Health page and the hub report. */
export const dbSizeVerdict = (bytes: number): Verdict => (bytes >= DB_SIZE_WARNING_GB * GB ? "warning" : "ok");

/** Carres: size of the engine's own database, in bytes. */
export async function readDatabaseBytes(db: DB): Promise<number> {
  const [r] = await db.execute<{ bytes: number }>(sql`SELECT pg_database_size(current_database())::float8 AS bytes`);
  return Number(r!.bytes);
}

export interface DocumentCounts {
  sales_orders: number;
  delivery_orders: number;
  purchase_orders: number;
  goods_receipts: number;
  sales_invoices: number;
}

/** Carres: stands in for load, since requests served are not stored anywhere the
 *  engine can read. */
export async function readDocuments24h(db: DB): Promise<DocumentCounts> {
  // company-scope: system-wide IT health counts, no row data returned.
  const [r] = await db.execute<Record<keyof DocumentCounts, number>>(sql`
    SELECT (SELECT count(*) FROM scm.mfg_sales_orders WHERE created_at > now() - interval '24 hours')::int AS sales_orders,
           (SELECT count(*) FROM scm.delivery_orders WHERE created_at > now() - interval '24 hours')::int AS delivery_orders,
           (SELECT count(*) FROM scm.purchase_orders WHERE created_at > now() - interval '24 hours')::int AS purchase_orders,
           (SELECT count(*) FROM scm.grns WHERE created_at > now() - interval '24 hours')::int AS goods_receipts,
           (SELECT count(*) FROM scm.sales_invoices WHERE created_at > now() - interval '24 hours')::int AS sales_invoices`);
  return r!;
}

/** The "AI (Anthropic)" row of GET /services: system-wide aggregates plus one
 *  error string, which the caller scrubs. */
export function aiServiceQuery(cutoffIso: string): SQL {
  // company-scope: system-wide IT health aggregates plus one scrubbed error string
  return sql`SELECT
        max(created_at) FILTER (WHERE ok) AS last_success_at,
        max(created_at) FILTER (WHERE NOT ok) AS last_failure_at,
        (SELECT error FROM public.ai_usage_events WHERE NOT ok
          ORDER BY created_at DESC LIMIT 1) AS last_error,
        count(*) FILTER (WHERE created_at >= ${cutoffIso})::int AS attempts_24h,
        count(*) FILTER (WHERE NOT ok AND created_at >= ${cutoffIso})::int AS failures_24h
      FROM public.ai_usage_events`;
}
