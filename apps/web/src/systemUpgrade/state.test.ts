import { beforeEach, describe, expect, it, vi } from "vitest";

const HOUR = 3_600_000;
vi.mock("./app", () => ({ API_BASE: "https://api.test", REPEATABLE: /\/session$/, isSignedIn: () => signedIn, noticeAllowed: () => signedIn }));
let signedIn = false;
const store = new Map<string, string>();
const storage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) };
const api = vi.fn<(path: string, init?: RequestInit) => Response>();
vi.stubGlobal("localStorage", storage);
vi.stubGlobal("sessionStorage", { getItem: () => null, setItem: () => {} });
vi.stubGlobal("navigator", { userActivation: { isActive: true } });
vi.stubGlobal("document", { visibilityState: "visible", addEventListener: () => {} });
const win = { location: { pathname: "/" }, addEventListener: () => {}, setTimeout: () => 0, clearTimeout: () => {}, fetch: async (input: RequestInfo | URL, init?: RequestInit) => api(String(input), init) };
vi.stubGlobal("window", win);

const { askNow, keepTesterCode, lastAnswer, pressRefused, readAnswer, resetUpgradeState, startUpgradeState, upgradeScreen } = await import("./state");
const { noticeSeen, upgradeNotice } = await import("./notice");
const { clockTime, minutesLeft, plannedOn } = await import("./words");

const NOW = Date.parse("2027-01-09T14:00:00Z"); // Sat 9 Jan, 10:00 pm
const iso = (ms: number) => new Date(ms).toISOString();
const answer = (o: Record<string, unknown>, askedAt = NOW) => readAnswer({ state: "open", changedAt: 1, now: iso(askedAt), ...o }, askedAt);

const original = win.fetch;
beforeEach(() => { resetUpgradeState(); store.clear(); signedIn = false; win.fetch = original; win.location.pathname = "/"; api.mockReset(); keepTesterCode(""); });

describe("which screen", () => {
  it("nothing in normal use, the strip before the start, the cover from the start, then open again", () => {
    expect(upgradeScreen(null, NOW)).toBe("none");
    expect(upgradeScreen(answer({}), NOW)).toBe("none");
    const soon = answer({ state: "soon", startsAt: iso(NOW + 60_000), serverClosesAt: iso(NOW + 150_000) });
    expect(upgradeScreen(soon, NOW)).toBe("soon");
    expect(upgradeScreen(soon, NOW + 60_000)).toBe("covered");
    expect(upgradeScreen(answer({ changedAt: 2 }), NOW + HOUR)).toBe("reopened");
    expect(upgradeScreen(answer({ changedAt: 2 }), NOW + HOUR + 31_000)).toBe("none");
  });
  it("a tester sees the app, with a line saying so", () => {
    expect(upgradeScreen(answer({ state: "closed", tester: true }), NOW)).toBe("testing");
  });
});

describe("requests refused for maintenance", () => {
  const refused = () => new Response("{}", { status: 503, headers: { "X-System-Upgrade": "closed" } });
  it("a read waits and is asked again on opening; a refused save comes back at once, once", async () => {
    let shut = true;
    const asked: string[] = [];
    api.mockImplementation((path, init) => {
      if (path.endsWith("/api/system-upgrade")) return Response.json({ state: shut ? "closed" : "open", changedAt: shut ? 5 : 6, now: new Date().toISOString() });
      asked.push(init?.method ?? "GET");
      return shut ? refused() : new Response("here");
    });
    startUpgradeState();
    await vi.waitFor(() => expect(lastAnswer()?.state).toBe("closed"));
    const read = win.fetch("https://api.test/api/employees");
    const save = await win.fetch("https://api.test/api/employees", { method: "POST", body: "{}" });
    expect(save.status).toBe(503);
    expect(pressRefused()).toBe(true);
    expect(upgradeScreen(lastAnswer(), Date.now())).toBe("covered");
    shut = false;
    await askNow(); await askNow();
    expect(upgradeScreen(lastAnswer(), Date.now())).toBe("reopened");
    expect(await (await read).text()).toBe("here");
    expect(asked.filter((m) => m === "POST")).toHaveLength(1);
  });
  it("a request nobody pressed for, and safe to repeat, waits like a read", async () => {
    let shut = true;
    api.mockImplementation((path) => (path.endsWith("/api/system-upgrade")
      ? Response.json({ state: shut ? "closed" : "open", changedAt: shut ? 5 : 6, now: new Date().toISOString() })
      : shut ? refused() : new Response("here")));
    startUpgradeState();
    const session = win.fetch("https://api.test/engine/session", { method: "POST" });
    await vi.waitFor(() => { upgradeScreen(lastAnswer(), Date.now()); expect(lastAnswer()?.state).toBe("closed"); });
    expect(pressRefused()).toBe(false);
    shut = false;
    await askNow(); await askNow();
    upgradeScreen(lastAnswer(), Date.now());
    expect(await (await session).text()).toBe("here");
  });
  it("other addresses are left alone, and no header is added in normal use", async () => {
    api.mockImplementation(() => new Response("ok"));
    startUpgradeState();
    await win.fetch("/version.json");
    await win.fetch("https://api.test/api/employees", { headers: { A: "b" } });
    expect(api).toHaveBeenCalledWith("https://api.test/api/employees", { headers: { A: "b" } });
  });
});

describe("the line days ahead", () => {
  const plan = (startsAt: number) => answer({ planned: { startsAt: iso(startsAt), expectedEndAt: iso(startsAt + HOUR) } });
  it("only where it is allowed", () => {
    const a = plan(NOW + 24 * HOUR);
    expect(upgradeNotice(a, NOW)).toBeNull();
    signedIn = true;
    expect(upgradeNotice(a, NOW)?.kind).toBe("planned");
  });
  it("after OK it comes back the next day and an hour before", () => {
    signedIn = true;
    const a = plan(NOW + 24 * HOUR);
    noticeSeen(upgradeNotice(a, NOW)!, NOW);
    expect(upgradeNotice(a, NOW + HOUR)).toBeNull();
    expect(upgradeNotice(a, NOW + 3 * HOUR)).not.toBeNull();
    noticeSeen(upgradeNotice(a, NOW + 20 * HOUR)!, NOW + 20 * HOUR);
    expect(upgradeNotice(a, NOW + 21 * HOUR)).toBeNull();
    expect(upgradeNotice(a, NOW + 23 * HOUR)).not.toBeNull();
  });
});

describe("the words", () => {
  it("give the time as 10:00 pm, with the day when it is not today", () => {
    expect(clockTime(NOW, NOW)).toBe("10:00 pm");
    expect(clockTime(NOW + 24 * HOUR, NOW)).toBe("Sun 10 Jan, 10:00 pm");
    expect(plannedOn(NOW, NOW + HOUR)).toBe("Maintenance on Sat 9 Jan, 10:00 pm to 11:00 pm.");
    expect(minutesLeft(61_000)).toBe("2 min");
  });
});
