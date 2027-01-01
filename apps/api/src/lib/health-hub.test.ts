import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("./supabase", () => ({ adminClient: vi.fn(), userClient: vi.fn() }));
import type { Bindings } from "../types";
import { buildHealthReport, countFault, isFault, maskedPath, measureHealth, recordFault, sendClosedReport, sendHealthReport, type HealthFacts } from "./health-hub";
import { adminClient } from "./supabase";

const FACTS: HealthFacts = {
  time: "2027-01-01T00:00:00.000Z", db: { ok: true, latency_ms: 40 }, written24h: 12, faults24h: 0, latestFaults: [], databaseBytes: 2 * 1024 ** 3,
};
const statusOf = (facts: Partial<HealthFacts>, key: string) => buildHealthReport({ ...FACTS, ...facts }).checks.find((check) => check.key === key)?.status;

type Reply = { data?: unknown; count?: number | null; error?: { message: string } | null };
/** A database answering each table from `replies`; every filter returns the query itself. */
function fakeDb(replies: Record<string, Reply>) {
  const calls: string[] = [];
  const query = (name: string) => {
    const reply = { data: null, count: null, error: null, ...replies[name] };
    const q: Record<string, unknown> = { then: (done: (r: typeof reply) => unknown) => Promise.resolve(reply).then(done) };
    for (const step of ["select", "gte", "lt", "order", "limit", "insert", "delete"]) q[step] = (...args: unknown[]) => { calls.push(`${name}.${step} ${JSON.stringify(args)}`); return q; };
    return q;
  };
  return { db: { from: query, rpc: query } as never, calls };
}
const HEALTHY = { app_users: {}, orders: { count: 3 }, payments: { count: 2 }, invoices: { count: 1 }, api_faults: { data: [], count: 0 }, health_database_bytes: { data: 1024 ** 3 } };
const env = (extra: Partial<Bindings> = {}) => ({ SUPABASE_URL: "x", SUPABASE_SERVICE_ROLE_KEY: "x", ...extra }) as Bindings;
const SET = { IT_HUB_URL: "https://hub.test/", IT_HUB_API_KEY: "test-key" };
const fetchMock = vi.fn();

beforeEach(() => { vi.clearAllMocks(); vi.stubGlobal("fetch", fetchMock); });
afterEach(() => vi.unstubAllGlobals());

describe("the report", () => {
  it("carries one check for each of the four signals", () => {
    expect(buildHealthReport(FACTS).checks.map((check) => [check.key, check.status])).toEqual([
      ["db_speed", "ok"], ["requests_24h", "ok"], ["errors_24h", "ok"], ["db_size", "ok"],
    ]);
  });

  it.each([[0, "ok"], [1, "warning"], [10, "warning"], [11, "critical"]])("%i server errors is %s", (faults24h, expected) => {
    expect(statusOf({ faults24h }, "errors_24h")).toBe(expected);
  });

  it("what could not be measured is off, never a healthy zero", () => {
    const report = buildHealthReport({ ...FACTS, written24h: null, faults24h: null, databaseBytes: null });
    expect(report.checks.slice(1).map((check) => check.status)).toEqual(["off", "off", "off"]);
    expect(report.counts).toEqual({});
    expect(report.ok).toBe(true);
  });

  it("a database that does not answer is critical, a slow or large one a warning", () => {
    expect(statusOf({ db: { ok: false, latency_ms: 5 } }, "db_speed")).toBe("critical");
    expect(statusOf({ db: { ok: true, latency_ms: 2000 } }, "db_speed")).toBe("warning");
    expect(statusOf({ databaseBytes: 6 * 1024 ** 3 }, "db_size")).toBe("warning");
  });
});

describe("faults", () => {
  it("masks ids, numbers and link tokens in the address", () => {
    expect(maskedPath("/api/orders/3f0e7c1a-1111-2222-3333-444455556666/lines")).toBe("/api/orders/:id/lines");
    expect(maskedPath("/link/Abc123XYZ/orders/42")).toBe("/link/:id/orders/:id");
  });

  it("not set up (501, 503) and refusals are not faults", () => {
    expect([500, 502, 504].every(isFault)).toBe(true);
    expect([200, 404, 409, 501, 503].some(isFault)).toBe(false);
  });

  it("a fault that cannot be stored throws nothing", async () => {
    vi.mocked(adminClient).mockImplementation(() => { throw new Error("no table"); });
    await expect(recordFault(env(), "GET", "/api/orders", 500)).resolves.toBeUndefined();
  });
});

describe("measuring", () => {
  it("adds up what was written and reads the size", async () => {
    const report = await measureHealth(fakeDb(HEALTHY).db);
    expect(report.counts).toEqual({ written_24h: 6, errors_24h: 0 });
    expect(report.checks.find((check) => check.key === "db_size")?.value).toBe("1.00 GB");
  });

  it("before migration 0784, errors and size are off and the rest still reports", async () => {
    const missing = { error: { message: "does not exist" } };
    const report = await measureHealth(fakeDb({ ...HEALTHY, api_faults: missing, health_database_bytes: missing }).db);
    expect(report.checks.map((check) => check.status)).toEqual(["ok", "ok", "off", "off"]);
  });

  it("one table that cannot be counted means no total, not a smaller one", async () => {
    const report = await measureHealth(fakeDb({ ...HEALTHY, payments: { error: { message: "timeout" } } }).db);
    expect(report.checks.find((check) => check.key === "requests_24h")?.status).toBe("off");
  });
});

describe("sending", () => {
  it("measures and sends nothing while either secret is unset", async () => {
    expect(await sendHealthReport(env())).toBe("not_configured");
    expect(await sendHealthReport(env({ IT_HUB_URL: SET.IT_HUB_URL }))).toBe("not_configured");
    expect(fetchMock).not.toHaveBeenCalled();
    expect(adminClient).not.toHaveBeenCalled();
  });

  it("posts to the hub with its key and drops faults past 30 days", async () => {
    const { db, calls } = fakeDb(HEALTHY);
    vi.mocked(adminClient).mockReturnValue(db);
    fetchMock.mockResolvedValue(new Response("{}", { status: 200 }));
    expect(await sendHealthReport(env(SET))).toBe("sent");
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://hub.test/api/v1/sys/health");
    expect(new Headers(init.headers).get("authorization")).toBe("Bearer test-key");
    expect(calls.some((call) => call.startsWith("api_faults.lt"))).toBe(true);
  });

  it("a hub that refuses or cannot be reached costs a log line", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    vi.mocked(adminClient).mockReturnValue(fakeDb(HEALTHY).db);
    fetchMock.mockResolvedValueOnce(new Response("no", { status: 401 })).mockRejectedValueOnce(new Error("offline"));
    expect(await sendHealthReport(env(SET))).toBe("refused");
    expect(await sendHealthReport(env(SET))).toBe("unreachable");
  });
});

describe("while closed for maintenance", () => {
  it("still tells the hub, without asking the database and with nothing green", async () => {
    fetchMock.mockResolvedValue(new Response("{}", { status: 200 }));
    vi.mocked(adminClient).mockClear();
    expect(await sendClosedReport(env(SET))).toBe("sent");
    const sent = JSON.parse((fetchMock.mock.calls.at(-1) as [string, RequestInit])[1].body as string);
    expect(sent.db).toBeUndefined();
    expect(sent.checks.map((c: { status: string }) => c.status)).toEqual(["off", "off", "off", "off"]);
    expect(adminClient).not.toHaveBeenCalled();
  });
});

describe("counting an answer", () => {
  const request = new Request("https://api.test/api/orders/42?token=secret", { method: "POST" });

  it("writes a server error down after the reply, with the id and the query left out", async () => {
    const { db, calls } = fakeDb(HEALTHY);
    vi.mocked(adminClient).mockReturnValue(db);
    const waitUntil = vi.fn();
    countFault(env(), request, 500, { waitUntil } as never);
    await waitUntil.mock.calls[0]?.[0];
    expect(calls).toEqual([`api_faults.insert ${JSON.stringify([{ method: "POST", path: "/api/orders/:id", status: 500 }])}`]);
  });

  it("leaves a good answer and a refusal alone", () => {
    const waitUntil = vi.fn();
    for (const status of [200, 404, 503]) countFault(env(), request, status, { waitUntil } as never);
    expect(waitUntil).not.toHaveBeenCalled();
  });
});
