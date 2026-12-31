import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  HIDDEN_RETURN_MS,
  IDLE_MS,
  IDLE_TICK_MS,
  MIN_LOAD_AGE_MS,
  SAVE_LIMIT_MS,
  SAVE_SETTLE_MS,
  trackSave,
  installBusyWatch,
  isBusy,
  startAutoUpdate,
  workOnScreen,
  type AutoUpdate,
} from "./autoUpdate";
import { holdLeaveGuard, resetLeaveGuardForTests } from "./leaveGuard";
import { holdUnsavedWork } from "./unsavedWork";
import { correlatedFetch } from "./requestCorrelation";

let visibility: DocumentVisibilityState = "visible";
Object.defineProperty(document, "visibilityState", { configurable: true, get: () => visibility });

function see(state: DocumentVisibilityState) {
  visibility = state;
  document.dispatchEvent(new Event("visibilitychange"));
}
function away(ms: number) {
  see("hidden");
  vi.advanceTimersByTime(ms);
  see("visible");
}
const idle = () => vi.advanceTimersByTime(IDLE_MS + IDLE_TICK_MS);
const add = <K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  document.body.appendChild(el);
  return el;
};

let off: () => void;
let release: (() => void) | undefined;
let update: AutoUpdate;
let reload: ReturnType<typeof vi.fn>;

function open(age = MIN_LOAD_AGE_MS + 60_000, latest = "bbb") {
  vi.setSystemTime(performance.timeOrigin + age);
  off = installBusyWatch();
  reload = vi.fn();
  update = startAutoUpdate(reload as unknown as () => void);
  update.setLatest(latest);
}

beforeEach(() => {
  vi.useFakeTimers();
  visibility = "visible";
  sessionStorage.clear();
  window.history.replaceState(null, "", "/scm/sales-orders");
});
afterEach(() => {
  update.dispose();
  off();
  resetLeaveGuardForTests();
  release?.();
  release = undefined;
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
  vi.useRealTimers();
});

describe("when a newer build loads by itself", () => {
  it("applies on return after 2 minutes away, not sooner", () => {
    open();
    away(HIDDEN_RETURN_MS - 1000);
    expect(reload).not.toHaveBeenCalled();
    away(HIDDEN_RETURN_MS);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("applies after 10 idle minutes, on the same address", () => {
    open();
    idle();
    expect(reload).toHaveBeenCalledTimes(1);
    expect(window.location.pathname).toBe("/scm/sales-orders");
  });

  it("applies when another page is opened", () => {
    open();
    update.pageChanged();
    vi.advanceTimersByTime(1);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("applies when the check that the return started answers late", () => {
    open(undefined, "");
    away(HIDDEN_RETURN_MS);
    vi.advanceTimersByTime(800);
    update.setLatest("bbb");
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("does not reload a second time within 2 hours of loading", () => {
    open(5 * 60_000);
    away(HIDDEN_RETURN_MS);
    idle();
    expect(reload).not.toHaveBeenCalled();
  });

  it("does not retry a build the page still lacks after reloading for it", () => {
    open();
    away(HIDDEN_RETURN_MS);
    update.dispose();
    off();
    open(3 * MIN_LOAD_AGE_MS);
    away(HIDDEN_RETURN_MS);
    idle();
    expect(reload).not.toHaveBeenCalled();
  });
});

describe("what a reload would lose is left alone", () => {
  const held = () => {
    away(HIDDEN_RETURN_MS);
    idle();
    expect(reload).not.toHaveBeenCalled();
  };

  it("typed text survives", () => {
    open();
    const field = add("textarea");
    field.value = "Test remark";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    held();
    expect(field.value).toBe("Test remark");
    expect(workOnScreen()).toBe(true);
  });

  it("a picked file survives", () => {
    open();
    const picker = add("input", { type: "file" });
    Object.defineProperty(picker, "files", { value: [new File(["x"], "sample.png")] });
    picker.dispatchEvent(new Event("change", { bubbles: true }));
    held();
    expect(picker.files?.[0]?.name).toBe("sample.png");
  });

  it("a save in flight is not cut, nor one that just finished", async () => {
    let finish!: (r: Response) => void;
    vi.stubGlobal("fetch", () => new Promise<Response>((resolve) => (finish = resolve)));
    open();
    const save = correlatedFetch("/api/scm/anything", { method: "PATCH" });
    held();
    finish(new Response("{}"));
    await save;
    expect(isBusy()).toBe(true);
    vi.advanceTimersByTime(IDLE_TICK_MS);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("the app's own 'who is online' message is not a save", () => {
    vi.stubGlobal("fetch", () => new Promise<Response>(() => {}));
    open();
    void correlatedFetch("/api/presence/heartbeat", { method: "POST" });
    expect(isBusy()).toBe(false);
  });

  it.each([
    ["the leave guard", () => void holdLeaveGuard()],
    ["a declared unsaved form", () => void (release = holdUnsavedWork())],
    ["a create page", () => window.history.replaceState(null, "", "/scm/sales-orders/new")],
    ["an open dialog", () => void add("div", { "aria-modal": "true" })],
    ["a camera", () => void add("video")],
  ])("%s", (_name, make) => {
    open();
    make();
    held();
  });
});

describe("once the person has done something on this screen", () => {
  const later = () => {
    away(HIDDEN_RETURN_MS + 60_000);
    idle();
  };

  it("work done with plain buttons is not reloaded away", () => {
    open();
    const remove = add("button");
    remove.addEventListener("click", () => add("p").append("removed"));
    remove.click();
    later();
    expect(reload).not.toHaveBeenCalled();
    update.pageChanged();
    vi.advanceTimersByTime(1);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("an opened camera or file picker waits for its photo", () => {
    open();
    const label = add("label");
    label.appendChild(add("input", { type: "file" }));
    label.click();
    later();
    expect(reload).not.toHaveBeenCalled();
  });

  it("following a link does not count", () => {
    open();
    add("a", { href: "#top" }).click();
    later();
    expect(reload).toHaveBeenCalledTimes(1);
  });
});

describe("waits that must end, and dialogs nobody sees", () => {
  afterEach(() => vi.useRealTimers());

  it("stops waiting for a save that never gets an answer", () => {
    vi.useFakeTimers();
    const off = installBusyWatch();
    trackSave();
    expect(workOnScreen()).toBe(true);
    vi.advanceTimersByTime(SAVE_LIMIT_MS + SAVE_SETTLE_MS);
    expect(isBusy()).toBe(false);
    off();
  });

  it("does not count a dialog that is not displayed", () => {
    const off = installBusyWatch();
    const wrapper = document.body.appendChild(document.createElement("div"));
    wrapper.style.display = "none";
    wrapper.appendChild(document.createElement("div")).setAttribute("role", "dialog");
    expect(isBusy()).toBe(false);
    wrapper.style.display = "";
    expect(isBusy()).toBe(true);
    wrapper.remove();
    off();
  });
});
