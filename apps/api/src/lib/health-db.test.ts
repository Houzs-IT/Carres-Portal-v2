import { Hono } from "hono";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const db = vi.hoisted(() => ({ ask: vi.fn() }));

vi.mock("./supabase", () => ({
  adminClient: () => ({ from: () => ({ select: () => ({ limit: () => ({ abortSignal: () => db.ask() }) }) }) }),
}));

import { HEALTH_DB_TIMEOUT_MS, healthDb } from "./health-db";

const app = new Hono();
app.get("/health/db", healthDb as never);

async function answer() {
  const res = await app.request("/health/db", {}, {});
  return { status: res.status, cache: res.headers.get("Cache-Control"), body: (await res.json()) as unknown };
}

describe("GET /health/db", () => {
  beforeEach(() => {
    db.ask.mockReset().mockResolvedValue({ data: [], error: null });
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("answers 200 when the database answers", async () => {
    expect(await answer()).toEqual({ status: 200, cache: "no-store", body: { ok: true, db_ms: expect.any(Number) } });
  });

  it("answers 503 without details when the read fails", async () => {
    db.ask.mockResolvedValue({ data: null, error: { message: "could not reach some-host" } });
    expect(await answer()).toEqual({ status: 503, cache: "no-store", body: { ok: false, db_ms: expect.any(Number) } });
  });

  it("answers 503 after the deadline when the database hangs", async () => {
    vi.useFakeTimers();
    db.ask.mockReturnValue(new Promise(() => {}));
    const pending = answer();
    await vi.advanceTimersByTimeAsync(HEALTH_DB_TIMEOUT_MS);
    expect(await pending).toEqual({ status: 503, cache: "no-store", body: { ok: false, db_ms: HEALTH_DB_TIMEOUT_MS } });
    expect(vi.getTimerCount()).toBe(0);
  });
});
