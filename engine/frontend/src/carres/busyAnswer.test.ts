// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

const PORTAL = "http://localhost:5173";
const parent = { postMessage: vi.fn() } as unknown as Window;
let autoUpdate: typeof import("../lib/autoUpdate");
let off = () => {};

beforeAll(async () => {
  // Framed: this window is not the top one.
  Object.defineProperty(window, "top", { configurable: true, value: {} });
  Object.defineProperty(window, "parent", { configurable: true, value: parent });
  autoUpdate = await import("../lib/autoUpdate");
  (await import("./embed")).answerCarresBusy();
});
afterEach(() => {
  off();
  document.body.innerHTML = "";
  vi.mocked(parent.postMessage).mockClear();
});

function ask(moment: string, origin = PORTAL, source: Window = parent) {
  window.dispatchEvent(new MessageEvent("message", { origin, source, data: { type: "carres:busy?", id: 7, moment } }));
}
const answered = () => (vi.mocked(parent.postMessage).mock.calls[0]?.[0] as { busy?: boolean } | undefined)?.busy;

describe("the portal asking whether this frame is busy", () => {
  it("answers the portal, to the portal's own origin", () => {
    off = autoUpdate.installBusyWatch();
    ask("return");
    expect(parent.postMessage).toHaveBeenCalledWith({ type: "carres:busy", id: 7, busy: false }, PORTAL);
  });

  it("ignores another site, and another window", () => {
    ask("return", "https://other.example.test");
    ask("return", PORTAL, window);
    expect(parent.postMessage).not.toHaveBeenCalled();
  });

  it.each([
    ["refresh", false],
    ["leave", false],
    ["return", true],
    ["idle", true],
  ])("after a plain button press, %s: %s", (moment, busy) => {
    off = autoUpdate.installBusyWatch();
    document.body.appendChild(document.createElement("button")).click();
    ask(moment);
    expect(answered()).toBe(busy);
  });

  it("is not idle while the person was here just now, and an unknown question is busy", () => {
    off = autoUpdate.installBusyWatch();
    ask("idle");
    expect(answered()).toBe(true);
    vi.mocked(parent.postMessage).mockClear();
    ask("something else");
    expect(answered()).toBe(true);
  });
});

describe("the portal about to reload around this frame", () => {
  it("is told it is free only after the phone screen has been noted", async () => {
    const { onBeforeManualReload } = await import("../lib/beforeManualReload");
    const note = vi.fn();
    const stop = onBeforeManualReload(note);
    off = autoUpdate.installBusyWatch();
    ask("return");
    expect(note).toHaveBeenCalledTimes(1);
    document.body.appendChild(document.createElement("button")).click();
    ask("return");
    expect(note).toHaveBeenCalledTimes(1);
    stop();
  });
});
