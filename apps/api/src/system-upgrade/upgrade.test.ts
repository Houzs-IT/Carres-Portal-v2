import { beforeEach, describe, expect, it, vi } from "vitest";
import worker from "../index";
import type { Bindings } from "../types";
import { takeOwedTimers } from "./owed";
import { forgetUpgradeState } from "./state";

const jobs = vi.hoisted(() => ({ contact: vi.fn(async () => 0), followUp: vi.fn(async () => {}), close: vi.fn(async () => {}), work: vi.fn(async () => {}) }));
vi.mock("../cron/contact-by", () => ({ runContactByCron: jobs.contact, runFollowUpMaintenanceCron: jobs.followUp }));
vi.mock("../cron/dealer-commission-close", () => ({ runDealerCommissionCloseCron: jobs.close }));
vi.mock("../cron/work-activity", () => ({ runWorkActivityCron: jobs.work }));

const MIN = 60_000;
const iso = (at: number) => new Date(at).toISOString();
const files = new Map<string, string>();
const bucket = {
  get: async (key: string) => { const text = files.get(key); return text === undefined ? null : { etag: text, body: text, json: async () => JSON.parse(text) as unknown }; },
  put: async (key: string, text: string) => { files.set(key, text); return { key }; },
  delete: async (key: string) => void files.delete(key),
  list: async ({ prefix }: { prefix: string }) => ({ objects: [...files.keys()].filter((k) => k.startsWith(prefix)).map((key) => ({ key })) }),
} as unknown as R2Bucket;
const env = { SYSTEM_UPGRADE_CODE: "CARRES", POD_BUCKET: bucket } as unknown as Bindings;
let later: Promise<unknown>[] = [];
const ctx = { waitUntil: (p: Promise<unknown>) => void later.push(p), passThroughOnException: () => {} } as unknown as ExecutionContext;
const settled = async () => { while (later.length) { const now = later; later = []; await Promise.all(now); } };

let on = true;
let changedAt = 0;
const call = async (path: string, init: RequestInit = {}) => worker.fetch(new Request(`https://api.test${path}`, init), env, ctx);
const timer = async (cron: string, at = Date.now()) => { worker.scheduled({ cron, scheduledTime: at, noRetry: () => {} }, env, ctx); await settled(); };

beforeEach(() => {
  forgetUpgradeState();
  files.clear();
  later = [];
  vi.clearAllMocks();
  vi.spyOn(console, "log").mockImplementation(() => {});
  const startsAt = Date.now() - 10 * MIN;
  on = true;
  changedAt = startsAt;
  vi.stubGlobal("fetch", async () => Response.json({ v: 1, now: iso(Date.now()), systems: { CARRES: { changedAt, on, windowId: "w", startsAt: iso(startsAt), serverClosesAt: iso(startsAt + 90_000), expectedEndAt: iso(startsAt + 60 * MIN), endedAt: null, note: { en: "", zh: "" }, testerHash: null } } }));
});

describe("the portal's API while Carres is under maintenance", () => {
  it("refuses reads and saves, Stripe's messages included, so that Stripe sends them again", async () => {
    for (const [path, method] of [["/api/me", "GET"], ["/api/orders", "POST"], ["/api/stripe/webhook", "POST"], ["/no-such-page", "GET"]]) {
      const refused = await call(path, { method, headers: { Origin: "https://pos.carresofficial.com" } });
      expect(refused.status, path).toBe(503);
      expect(refused.headers.get("X-System-Upgrade")).toBe("closed");
      expect(refused.headers.get("Access-Control-Allow-Origin")).toBe("https://pos.carresofficial.com");
      expect(await refused.json()).toMatchObject({ code: "SYSTEM_UPGRADE" });
    }
  });
  it("still answers health, its own status, and the engine's signed questions", async () => {
    expect((await call("/health")).status).toBe(200);
    expect(await (await call("/api/system-upgrade?detail=1")).json()).toMatchObject({ state: "closed", covered: true, ready: true, held: 0, failed: 0 });
    expect((await call("/engine/staff-accounts", { method: "POST" })).headers.get("X-System-Upgrade")).toBeNull();
  });
  it("owes the daily jobs and runs them once after the opening", async () => {
    await timer("0 1 * * *");
    await timer("* 0-12 * * *", Math.floor(Date.now() / (5 * MIN)) * 5 * MIN);
    expect(jobs.contact).not.toHaveBeenCalled();
    on = false;
    changedAt = Date.now();
    forgetUpgradeState();
    await timer("*/5 * * * *");
    await timer("*/5 * * * *");
    for (const job of Object.values(jobs)) expect(job).toHaveBeenCalledTimes(1);
    expect(await takeOwedTimers(env, "CARRES", "portal")).toEqual([]);
  });
});

it("changes nothing in normal use, or without a code", async () => {
  on = false;
  expect((await call("/api/me")).status).toBe(401);
  on = true;
  forgetUpgradeState();
  expect((await worker.fetch(new Request("https://api.test/api/me"), { ...env, SYSTEM_UPGRADE_CODE: undefined } as Bindings, ctx)).status).toBe(401);
});
