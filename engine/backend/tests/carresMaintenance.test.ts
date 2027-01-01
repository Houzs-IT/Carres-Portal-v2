// Carres only (not part of Houzs's code): the maintenance switch through the real entry point (src/index.ts). Only the
// hub, the file store and the app behind the door are replaced, in memory. Made-up data.
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import type { Env } from "../src/types";
import worker, { app } from "../src/index";
import { arrivedAt, itemsForStaff, putBackItems, settleItem } from "../src/carres/upgrade/kept";
import { takeOwedTimers } from "../src/carres/upgrade/owed";
import { forgetUpgradeState } from "../src/carres/upgrade/state";

const MIN = 60_000;
const TESTER = "a-long-made-up-tester-code-for-this-window";
const CHAT_KEY = "made-up-chat-key";
const SCREENS = "https://carres-scm.pages.dev";

type File = { data: Uint8Array; etag: string; meta?: Record<string, string> };
function fakeBucket() {
  const files = new Map<string, File>();
  let n = 0;
  const wrap = (key: string, f: File) => ({
    key, etag: f.etag, customMetadata: f.meta ?? {},
    text: async () => new TextDecoder().decode(f.data),
    json: async () => JSON.parse(new TextDecoder().decode(f.data)) as unknown,
    arrayBuffer: async () => f.data.slice().buffer,
  });
  const bucket = {
    get: async (key: string) => { const f = files.get(key); return f ? wrap(key, f) : null; },
    put: async (key: string, value: string | ArrayBuffer | Uint8Array, o?: { onlyIf?: { etagMatches?: string; etagDoesNotMatch?: string }; customMetadata?: Record<string, string> }) => {
      const there = files.get(key);
      if (o?.onlyIf?.etagMatches !== undefined && there?.etag !== o.onlyIf.etagMatches) return null;
      if (o?.onlyIf?.etagDoesNotMatch === "*" && there) return null;
      const f = { data: typeof value === "string" ? new TextEncoder().encode(value) : new Uint8Array(value), etag: `e${++n}`, meta: o?.customMetadata };
      files.set(key, f);
      return wrap(key, f);
    },
    delete: async (key: string) => void files.delete(key),
    list: async ({ prefix = "", limit = 1000 }: { prefix?: string; limit?: number }) =>
      ({ objects: [...files.keys()].filter((k) => k.startsWith(prefix)).sort().slice(0, limit).map((key) => ({ key })), truncated: false }),
  };
  return { files, bucket: bucket as unknown as R2Bucket };
}

let n = 0;
let code = "";
let store = fakeBucket();
let hub: Record<string, unknown> | "down" | null = null;
let reached: string[] = [];
let answer: (request: Request) => Response | Promise<Response> = () => new Response("reached the app");
let later: Promise<unknown>[] = [];
const ctx = { waitUntil: (p: Promise<unknown>) => void later.push(p), passThroughOnException: () => {} } as unknown as ExecutionContext;
const settled = async () => { while (later.length) { const now = later; later = []; await Promise.all(now); } };
const env = (extra: Partial<Env> = {}) => ({
  POD_BUCKET: store.bucket, SYSTEM_UPGRADE_CODE: code, SYSTEM_UPGRADE_HOLD_KEYS: `1:${Buffer.alloc(32, 7).toString("base64")}`,
  CHAT_CALLBACK_KEY: CHAT_KEY, DB: { prepare: () => ({ first: async () => ({ ok: 1 }) }) }, ...extra,
}) as unknown as Env;
const iso = (at: number) => new Date(at).toISOString();
const says = async (on: boolean, startsAt: number, changedAt = startsAt) => ({
  changedAt, on, windowId: "w", startsAt: iso(startsAt), serverClosesAt: iso(startsAt + 90_000), expectedEndAt: iso(startsAt + 60 * MIN), endedAt: on ? null : iso(changedAt),
  note: { en: "Made-up note", zh: "" }, announceFrom: null, cancelled: null,
  testerHash: Buffer.from(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(TESTER))).toString("hex"),
});
const call = (path: string, init: RequestInit = {}, extra: Partial<Env> = {}) => worker.fetch(new Request(`https://api.test${path}`, init), env(extra), ctx);
const tap = (ref: string, key = CHAT_KEY): RequestInit => ({ method: "POST", headers: { "X-Chat-Key": key, "Content-Type": "application/json" }, body: JSON.stringify({ ref, event: "confirm" }) });
const keys = (part: string) => [...store.files.keys()].filter((k) => k.includes(`/${code}/${part}`));
const timer = (cron: string, at = Date.now()) => worker.scheduled({ cron, scheduledTime: at, noRetry: () => {} }, env(), ctx);
/** The switch is off again. */
const reopen = async () => {
  hub = await says(false, Date.now() - 30 * MIN, Date.now());
  forgetUpgradeState(); // instead of waiting 15 seconds for the next question to the hub
};

beforeEach(async () => {
  n += 1;
  code = `E${n}-TEST`.padStart(7, "A");
  store = fakeBucket();
  reached = [];
  later = [];
  answer = () => new Response("reached the app");
  hub = await says(true, Date.now() - 10 * MIN);
  vi.stubGlobal("fetch", async () => {
    if (hub === "down") throw new Error("hub down");
    return Response.json({ v: 1, now: iso(Date.now()), systems: hub ? { [code]: hub } : {} });
  });
  vi.spyOn(app, "fetch").mockImplementation(async (request: Request) => { reached.push(new URL(request.url).pathname); return answer(request); });
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "log").mockImplementation(() => {});
});
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe("while it is closed", () => {
  test("no mounted route is reached, by a read or by a save", async () => {
    const mounted = [...new Set(app.routes.map((r) => r.path.replaceAll("*", "x").replace(/:\w+(\{[^}]*\})?\??/g, "1")))];
    expect(mounted.length).toBeGreaterThan(300);
    const open = new Set(["/", "/x", "/health", "/health/db", "/api/carres-sso", "/api/carres-supplier/auth/me"]);
    for (const path of mounted.filter((p) => !open.has(p))) {
      for (const method of ["GET", "POST"]) expect((await call(path, { method })).status, `${method} ${path}`).toBe(503);
    }
    expect(reached).toEqual([]);
  });

  test("the refusal says what it is, to the browser pages too, and never to a strange address", async () => {
    const refused = await call("/api/orders", { method: "POST", headers: { Origin: SCREENS } });
    expect(refused.headers.get("X-System-Upgrade")).toBe("closed");
    expect(refused.headers.get("Retry-After")).toBe("60");
    expect(refused.headers.get("Access-Control-Allow-Origin")).toBe(SCREENS);
    expect(await refused.json()).toMatchObject({ code: "SYSTEM_UPGRADE", error: expect.stringContaining("This press was not accepted") });
    expect((await call("/api/orders", { headers: { Origin: "https://strange.example" } })).headers.get("Access-Control-Allow-Origin")).toBeNull();
  });

  test("health, the release check and the portal server's own sign-in question still get through", async () => {
    for (const path of ["/health", "/health/db", "/api/carres-supplier/auth/me"]) await call(path);
    await call("/api/carres-sso", { method: "POST" });
    expect(reached).toHaveLength(4);
    expect((await call("/api/carres-supplier/auth/me", { headers: { Authorization: "Bearer made-up" } })).status).toBe(503);
  });

  test("only the right tester code opens the door", async () => {
    expect((await call("/api/orders", { headers: { "X-Tester-Pass": "wrong" } })).status).toBe(503);
    expect((await call("/api/orders", { headers: { "X-Tester-Pass": TESTER } })).status).toBe(200);
  });
});

describe("in normal use", () => {
  test("off, unknown to the hub, without a code, or with the hub down from the start: open", async () => {
    hub = null;
    expect((await call("/api/orders", { method: "POST" })).status).toBe(200);
    hub = "down";
    code = `D${n}-TEST`.padStart(7, "A");
    expect((await call("/api/orders", { method: "POST" })).status).toBe(200);
    expect((await call("/api/orders", {}, { SYSTEM_UPGRADE_CODE: undefined })).status).toBe(200);
  });
  test("the emergency opening wins over the hub, for 24 hours at most", async () => {
    expect((await call("/api/orders", {}, { SYSTEM_UPGRADE_FORCE_OPEN_UNTIL: iso(Date.now() + 60 * MIN) })).status).toBe(200);
    expect((await call("/api/orders", {}, { SYSTEM_UPGRADE_FORCE_OPEN_UNTIL: iso(Date.now() + 25 * 60 * MIN) })).status).toBe(503);
  });
  test("the detail says what is missing and what waits", async () => {
    expect(await (await call("/api/system-upgrade?detail=1")).json()).toMatchObject({ state: "closed", covered: true, ready: true, missing: [], held: 0, failed: 0 });
    const bare = (await (await call("/api/system-upgrade?detail=1", {}, { SYSTEM_UPGRADE_HOLD_KEYS: undefined })).json()) as { ready: boolean; missing: string[] };
    expect(bare.ready).toBe(false);
    expect(bare.missing.join()).toContain("SYSTEM_UPGRADE_HOLD_KEYS");
  });
});

describe("what other systems send", () => {
  test("is kept unreadable, answered as received, and put in afterwards in order, with the time it came", async () => {
    for (const ref of ["ZZTEST-1", "ZZTEST-2", "ZZTEST-3"]) {
      expect(await (await call("/api/chat-callback", tap(ref))).json()).toEqual({ ok: true, held: true });
      await new Promise((go) => setTimeout(go, 2));
    }
    expect(reached).toEqual([]);
    for (const key of keys("items/held/")) expect(new TextDecoder().decode(store.files.get(key)?.data)).not.toContain("ZZTEST");
    const came: { ref: string; at: string | null }[] = [];
    const take = async (r: Request) => {
      expect(r.headers.get("X-Chat-Key")).toBe(CHAT_KEY);
      came.push({ ref: ((await r.json()) as { ref: string }).ref, at: arrivedAt(r) });
      return Response.json({ ok: true });
    };
    await putBackItems(env(), take, 50);
    expect(came).toEqual([]); // still closed
    await reopen();
    expect(await putBackItems(env(), take, 50)).toEqual({ done: 3, waiting: 0, failed: 0 });
    expect(came.map((c) => c.ref)).toEqual(["ZZTEST-1", "ZZTEST-2", "ZZTEST-3"]);
    expect(Date.parse(came[0].at ?? "")).toBeLessThanOrEqual(Date.now());
    expect(keys("items/held/")).toEqual([]);
  });

  test("the visit dates of service cases are kept with either key their route takes", async () => {
    const dates = (key: string): RequestInit => ({ method: "POST", headers: { "X-Intake-Key": key }, body: JSON.stringify({ updates: [{ assr_no: "ZZTEST-1", job: "PICKUP", date: "2030-03-02" }] }) });
    const only = { FORM_INTAKE_KEY: "made-up-form-key" };
    expect((await call("/api/assr-form-intake/delivery-dates", dates("wrong"), only)).status).toBe(503);
    expect(await (await call("/api/assr-form-intake/delivery-dates", dates("made-up-form-key"), only)).json()).toEqual({ ok: true, held: true });
    await reopen();
    const sent: string[] = [];
    expect(await putBackItems(env(only), async (r) => { sent.push(`${new URL(r.url).pathname} ${r.headers.get("X-Intake-Key")}`); return Response.json({ ok: true, results: [] }); }, 50)).toMatchObject({ done: 1 });
    expect(sent).toEqual(["/api/assr-form-intake/delivery-dates made-up-form-key"]);
  });

  test("with a wrong key, or for a door not set up here, is refused and not kept", async () => {
    expect((await call("/api/chat-callback", tap("ZZTEST-1", "wrong"))).status).toBe(503);
    expect((await call("/api/assr-form-intake", { method: "POST", headers: { "X-Intake-Key": "x" }, body: "{}" })).status).toBe(503);
    expect((await call("/api/chat-callback", tap("ZZTEST-1"), { SYSTEM_UPGRADE_HOLD_KEYS: undefined })).status).toBe(503);
    expect(keys("items/held/")).toEqual([]);
  });

  test("a later one waits behind an earlier one that has to be tried again; after three tries staff get it", async () => {
    await call("/api/chat-callback", tap("ZZTEST-1"));
    await new Promise((go) => setTimeout(go, 2));
    await call("/api/chat-callback", tap("ZZTEST-2"));
    await reopen();
    const tried: string[] = [];
    const fails = async (r: Request) => { const { ref } = (await r.json()) as { ref: string }; tried.push(ref); return ref === "ZZTEST-1" ? Response.json({ error: "made-up failure" }, { status: 500 }) : Response.json({ ok: true }); };
    expect(await putBackItems(env(), fails, 50)).toEqual({ done: 0, waiting: 2, failed: 0 });
    await putBackItems(env(), fails, 50);
    expect(await putBackItems(env(), fails, 50)).toEqual({ done: 1, waiting: 0, failed: 1 });
    expect(tried).toEqual(["ZZTEST-1", "ZZTEST-1", "ZZTEST-1", "ZZTEST-2"]);
    const [item] = await itemsForStaff(env(), code);
    expect(item).toMatchObject({ door: "customer-answer", why: "made-up failure", body: { ref: "ZZTEST-1" } });
    expect(await settleItem(env(), code, item.id, "again")).toBe(true);
    expect(await settleItem(env(), code, item.id, "settled")).toBe(false);
    expect(keys("items/held/")).toHaveLength(1);
    expect(await settleItem(env(), code, "../../other", "settled")).toBe(false);
  });

  test("a new one right after the opening queues behind what still waits", async () => {
    await call("/api/chat-callback", tap("ZZTEST-1"));
    await reopen();
    expect(await (await call("/api/chat-callback", tap("ZZTEST-2"))).json()).toEqual({ ok: true, held: true });
    answer = () => Response.json({ ok: true });
    await call("/api/system-upgrade"); // any open page: the kept ones go in
    await settled();
    expect(keys("items/held/")).toEqual([]);
    await call("/api/chat-callback", tap("ZZTEST-3"));
    expect(reached.filter((p) => p === "/api/chat-callback")).toHaveLength(3);
  });
});

describe("timers", () => {
  test("do not run while closed; the daily ones are owed once, and one too old is dropped", async () => {
    await timer("*/5 * * * *");
    await timer("0 2 * * *");
    await timer("5 16 * * *", Date.now() - 21 * 60 * MIN);
    await timer("*/30 * * * *", Date.parse("2027-01-08T05:00:00Z"));
    await settled();
    expect(await takeOwedTimers(env(), code, "engine")).toMatchObject([{ cron: "0 2 * * *" }]);
    expect(await takeOwedTimers(env(), code, "engine")).toEqual([]);
  });
});
