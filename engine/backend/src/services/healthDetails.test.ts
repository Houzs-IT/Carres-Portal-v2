import { afterEach, describe, expect, it, vi } from "vitest";
import type { DB } from "../db/client";
import type { DatabaseLoad } from "../routes/systemHealthDatabase";
import type { ServiceRow } from "../routes/systemHealthServices";
import type { Env } from "../types";
import type { HubHealthReport } from "./healthHub";
import type { JobRow, QueueRow } from "./healthMeasures";

vi.mock("../scm/lib/reconcile-ledger", () => ({ reconcileLedger: vi.fn(async () => ({ asOf: "", issueCount: 2, issues: [{ docType: "GRN", id: "a", docNo: "GRN-0001", status: "POSTED" }, { docType: "GRN", id: "b", docNo: "GRN-0002", status: "POSTED" }] })) }));
vi.mock("../db/supabase", () => ({ isSupabaseConfigured: () => true, getSupabaseService: () => ({ from: () => ({ select: () => ({ limit: async () => ({ error: null }) }) }) }) }));

const { backupsSection, buildHealthDetails, cardOf, databaseSection, errorsSection, hidePersonal, jobsSection, refreshKept, servicesSection, shortAddress, signInsSection, transfersSection, within } = await import("./healthDetails");

const NOW = Date.parse("2027-01-01T18:30:00Z"); // 02:30 in Malaysia
const AT = new Date(NOW).toISOString();
const job = (over: Partial<JobRow>): JobRow => ({ job: "email-outbox", cadence_min: 5, last_start: AT, last_status: "ok", last_error: null, last_good_at: AT, duration_ms: 1200, runs_24h: 288, failures_24h: 0, verdict: "ok", reason: "", ...over });
const queue = (over: Partial<Extract<QueueRow, { ok: true }>>): QueueRow => ({ name: "scan_jobs", label: "Document scans (OCR)", ok: true, waiting: 0, failed: 0, oldest_waiting_min: null, verdict: "ok", reason: "", ...over });
const load = (over: Partial<DatabaseLoad> = {}): DatabaseLoad => ({
  longTransactions: { ok: true, value: 0, limit: null, threshold: "", verdict: "ok", sessions: [], hiddenSessions: 0 },
  lockWaits: { ok: true, value: 0, limit: null, threshold: "", verdict: "ok", longestWaitSeconds: null },
  connections: { ok: true, value: 12, limit: 60, threshold: "", verdict: "ok", maxConnections: 60, poolerCap: 60, hiddenSessions: 0 },
  databaseSize: { ok: true, value: 2 * 1024 ** 3, limit: 0, threshold: "Warning from 6 GB", verdict: "ok", largestTables: [] },
  tempFiles: { ok: true, value: 0, limit: null, threshold: "", verdict: "ok", tempFiles: 0, statsReset: null },
  ...over,
});
const service = (over: Partial<ServiceRow>): ServiceRow => ({ key: "email", name: "Email (Resend)", status: "ok", ok: true, note: null, last_success_at: AT, last_failure_at: null, last_error: null, attempts_24h: 10, failures_24h: 0, ...over });
const report = (latency_ms: number, ok = true): HubHealthReport => ({ ok, time: AT, db: { ok, latency_ms }, counts: {}, checks: [], problems: [] });

describe("what leaves Carres", () => {
  it("carries no email, phone number, record number or full address", () => {
    expect(hidePersonal("GET /api/scm/orders/SO-0042 failed for a.b@shop.test , call +60 12-345 6789")).toBe("GET /api/scm/orders/:id failed for [email] , call [number]");
    expect(shortAddress("203.0.113.7")).toBe("203.0.113.*");
    expect(shortAddress("2001:db8:1:2::3")).toBe("2001:db8:1:*");
  });

  it("names a person by staff number only", () => {
    const logins = { verdict: "warning" as const, failed_24h: 12, failed_7d: 20, rate_limited_24h: 1, rate_limited_7d: 1, top_emails_24h: [{ email: "a@shop.test", user_id: 7, failures: 11, last_attempt_at: new Date(AT) }, { email: "x@shop.test", user_id: null, failures: 1, last_attempt_at: new Date(AT) }], top_ips_24h: [{ ip: "203.0.113.7", failures: 12, last_attempt_at: new Date(AT) }] };
    const s = signInsSection(logins, new Map([[7, "E0007"]]), AT);
    expect(s.rows.map((r) => r.who)).toEqual(["Staff number E0007", "Unknown account", "203.0.113.*"]);
    expect(JSON.stringify(s)).not.toContain("shop.test");
  });

  it("never sends the text of a database question", () => {
    const long = { ok: true as const, value: 1, limit: null, threshold: "", verdict: "warning" as const, hiddenSessions: 0, sessions: [{ seconds: 45, state: "active", waitEventType: null, query: "select * from customers where phone = '0123456789'" }] };
    const s = databaseSection(20, load({ longTransactions: long }), null, AT);
    expect(s.status).toBe("warning");
    expect(s.rows.find((r) => r.name === "Long question")).toMatchObject({ value: "45 s", note: "SELECT" });
    expect(JSON.stringify(s)).not.toContain("customers");
  });

  it("counts the stock check by kind of document, without a document number", () => {
    const s = backupsSection({ tried: AT, at: AT, value: { GRN: 2, "Delivery Order": 1 } }, NOW);
    expect(s.rows[0]).toMatchObject({ name: "Stock check", status: "warning" });
    expect(s.rows[0]!.note).toContain("3 documents that should have moved stock did not: GRN 2, Delivery Order 1");
  });
});

describe("what was not read is never shown as fine", () => {
  it("in every list", () => {
    const days3 = new Date(NOW - 3 * 86_400_000).toISOString();
    for (const s of [jobsSection(null, AT), transfersSection(null, null, AT), databaseSection(null, null, null, AT), signInsSection(null, new Map(), AT), errorsSection(null, "Could not be read", AT), servicesSection(null, [], AT), backupsSection(null, NOW), backupsSection({ tried: AT, at: days3, value: {} }, NOW)]) {
      expect(s.status).toBe("not_measured");
    }
    expect(transfersSection([{ name: "sync_command", label: "Amendment commands (2990)", ok: false, error: "boom" }], null, AT).rows[0]).toMatchObject({ status: "not_measured", open: null });
    expect(databaseSection(20, load(), null, AT).rows.find((r) => r.name === "Memory")).toMatchObject({ status: "not_measured" });
    expect(cardOf("services", "Services", false, servicesSection(null, [], AT))).toMatchObject({ value: "Not measured", status: "off" });
  });
});

describe("what needs a look", () => {
  it("puts the failed job first, with why and when it last worked", () => {
    const s = jobsSection([job({}), job({ job: "auto-do", verdict: "critical", reason: "Last run failed", last_status: "error", last_error: "timeout", last_good_at: "2026-12-31T00:00:00.000Z" })], AT);
    expect(s).toMatchObject({ status: "critical", summary: "1 of 2 jobs failed, late or slow" });
    expect(s.rows[0]).toMatchObject({ name: "auto-do", note: "Last run failed. timeout. 288 runs in 24 hours, the last took 1.2 s", last_good_at: "2026-12-31T00:00:00.000Z" });
  });

  it("keeps the 7-day count of order slips that could not be read", () => {
    expect(transfersSection([queue({})], 4, AT).rows[0]).toMatchObject({ status: "ok", note: "4 order slips could not be read in 7 days", can_close: false });
  });

  it("names the failing service, and a card made from a list is never red", () => {
    const s = servicesSection({ tried: AT, at: AT, value: [service({ status: "critical", last_failure_at: AT, last_error: "HTTP 500" }), service({ key: "ai", name: "AI (Anthropic)" })] }, [], AT);
    expect(s).toMatchObject({ status: "critical", summary: "1 of 2 services: Email (Resend)" });
    expect(s.rows[0]!.note).toBe("Last failure 2027-01-01: HTTP 500");
    expect(cardOf("services", "Services", true, s)).toMatchObject({ status: "warning", value: "Check" });
  });

  it("lists errors by kind with the 7-day count", () => {
    const row = (message: string) => ({ message, route: "/scm/orders/42", n: 3, people: 2, last_at: AT, total: 3, today: 1 });
    const s = errorsSection([row("[500] GET /api/x"), row("Cannot read x"), row("[slow 9s] GET /api/y")], "", AT);
    expect(s).toMatchObject({ status: "warning", total: 3, summary: "3 kinds of error in 7 days, 1 of them in the last 24 hours" });
    expect(s.rows.map((r) => r.kind)).toEqual(["Request failed", "Error on the page", "Slow answer"]);
    expect(s.rows[0]!.place).toBe("/scm/orders/:id");
  });
});

describe("the reads", () => {
  afterEach(() => vi.restoreAllMocks());
  const kv = () => {
    const store = new Map<string, string>();
    return { store, SESSION_CACHE: { get: async (k: string, type?: string) => { const v = store.get(k); return v === undefined ? null : type === "json" ? JSON.parse(v) : v; }, put: async (k: string, v: string) => void store.set(k, v) } };
  };

  it("asks a slow or dead database nothing", async () => {
    const transaction = vi.fn();
    const db = { transaction, execute: transaction } as unknown as DB;
    for (const r of [report(5_000), report(10, false)]) {
      const d = await buildHealthDetails(kv() as unknown as Env, db, r, [job({})], null, NOW);
      expect(d!.body.sections.errors).toMatchObject({ status: "not_measured", summary: "Not read: the database is down or slow" });
      await refreshKept(kv() as unknown as Env, db, r, NOW);
    }
    expect(transaction).not.toHaveBeenCalled();
  });

  it("keeps the night's stock check, does not repeat it the same night, and waits an hour after a failure", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { reconcileLedger } = await import("../scm/lib/reconcile-ledger");
    const env = kv();
    const db = { transaction: async () => { throw new Error("no"); } } as unknown as DB;
    await refreshKept(env as unknown as Env, db, report(10), Date.parse("2027-01-01T10:00:00Z"));
    expect(reconcileLedger).not.toHaveBeenCalled(); // not at night
    await refreshKept(env as unknown as Env, db, report(10), NOW);
    await refreshKept(env as unknown as Env, db, report(10), NOW + 3_600_000);
    expect(reconcileLedger).toHaveBeenCalledTimes(1);
    expect(JSON.parse(env.store.get("health:stock-check")!)).toMatchObject({ at: AT, value: { GRN: 2 } });
    expect(JSON.parse(env.store.get("health:largest-tables")!)).toMatchObject({ at: null, value: null });
  });

  it("gives up on a part that hangs", async () => {
    await expect(within(5, new Promise(() => {}))).rejects.toThrow("took over");
  });
});
