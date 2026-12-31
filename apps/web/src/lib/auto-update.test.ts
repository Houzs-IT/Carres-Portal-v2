import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  HIDDEN_RETURN_MS,
  IDLE_MS,
  IDLE_TICK_MS,
  MIN_LOAD_AGE_MS,
  SAVE_LIMIT_MS,
  SAVE_SETTLE_MS,
  holdBusy,
  installBusyWatch,
  isBusy,
  startAutoUpdate,
  type AutoUpdate,
} from "./auto-update";
import { useBusyHold } from "./use-busy-hold";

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
let update: AutoUpdate;
let reload: ReturnType<typeof vi.fn>;
let server: ReturnType<typeof vi.fn>;

/** A tab that has been open for `age`, with a newer version known. */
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
  server = vi.fn(async () => new Response("{}"));
  window.fetch = server as unknown as typeof fetch;
});
afterEach(() => {
  update.dispose();
  off();
  document.body.innerHTML = "";
  vi.useRealTimers();
});

describe("when a newer version loads by itself", () => {
  it("applies on return after 2 minutes away, not sooner", () => {
    open();
    away(HIDDEN_RETURN_MS - 1000);
    expect(reload).not.toHaveBeenCalled();
    away(HIDDEN_RETURN_MS);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("applies after 10 idle minutes, and a touch restarts the clock", () => {
    open();
    vi.advanceTimersByTime(IDLE_MS - 60_000);
    document.body.dispatchEvent(new Event("pointerdown", { bubbles: true }));
    vi.advanceTimersByTime(IDLE_MS - 60_000);
    expect(reload).not.toHaveBeenCalled();
    idle();
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("applies when another page is opened, and stays on that page", () => {
    window.history.pushState(null, "", "/operation/sales-orders?tab=open");
    open();
    update.pageChanged();
    vi.advanceTimersByTime(1);
    expect(reload).toHaveBeenCalledTimes(1);
    // A reload keeps the address; nothing here moves the person first.
    expect(window.location.pathname + window.location.search).toBe("/operation/sales-orders?tab=open");
  });

  it("never applies while hidden", () => {
    open();
    see("hidden");
    idle();
    update.pageChanged();
    vi.advanceTimersByTime(1);
    expect(reload).not.toHaveBeenCalled();
  });

  it("does not reload a second time within 2 hours of loading", () => {
    open(5 * 60_000);
    away(HIDDEN_RETURN_MS);
    idle();
    expect(reload).not.toHaveBeenCalled();
    vi.setSystemTime(performance.timeOrigin + MIN_LOAD_AGE_MS + 60_000);
    away(HIDDEN_RETURN_MS);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("does not retry a version the page still lacks after reloading for it", () => {
    open();
    away(HIDDEN_RETURN_MS);
    expect(reload).toHaveBeenCalledTimes(1);
    update.dispose();
    off();
    open(3 * MIN_LOAD_AGE_MS);
    away(HIDDEN_RETURN_MS);
    idle();
    expect(reload).not.toHaveBeenCalled();
    update.setLatest("ccc");
    away(HIDDEN_RETURN_MS);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("never reloads by itself when the tab cannot remember", () => {
    const refuse = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("refused");
    });
    open();
    away(HIDDEN_RETURN_MS);
    idle();
    expect(reload).not.toHaveBeenCalled();
    refuse.mockRestore();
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
    const field = add("input");
    field.value = "Test Customer";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    held();
    expect(field.value).toBe("Test Customer");
  });

  it("a picked file survives", () => {
    open();
    const picker = add("input", { type: "file" });
    Object.defineProperty(picker, "files", { value: [new File(["x"], "sample.png")] });
    picker.dispatchEvent(new Event("change", { bubbles: true }));
    held();
    expect(picker.files?.[0]?.name).toBe("sample.png");
  });

  it("a choice made on a custom control counts until the page is left", () => {
    open();
    const box = add("button", { role: "checkbox" });
    box.dispatchEvent(new Event("pointerup", { bubbles: true }));
    box.remove();
    held();
    update.pageChanged();
    vi.advanceTimersByTime(1);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("a save in flight is not cut, nor one that just finished", async () => {
    let finish!: (r: Response) => void;
    server.mockImplementation(() => new Promise<Response>((resolve) => (finish = resolve)));
    open();
    const save = window.fetch("/api/orders", { method: "POST" });
    held();
    finish(new Response("{}"));
    await save;
    expect(isBusy()).toBe(true);
    vi.advanceTimersByTime(IDLE_TICK_MS);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["an open dialog", () => add("div", { role: "dialog" })],
    ["a frame it cannot look into", () => add("iframe")],
    ["a camera", () => add("video")],
    ["a cursor in a field", () => add("input").focus()],
    ["a screen that holds memory-only work", () => void holdBusy()],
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
    const link = add("a", { href: "#top" });
    link.click();
    later();
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("a point of sale screen back at its start updates again", () => {
    open();
    const field = add("input");
    field.value = "Test Customer";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    const sale = renderHook(({ held }) => useBusyHold(held), { initialProps: { held: true } });
    later();
    expect(reload).not.toHaveBeenCalled();
    field.remove();
    act(() => sale.rerender({ held: false }));
    later();
    expect(reload).toHaveBeenCalledTimes(1);
    cleanup();
  });
});

describe("waits that must end, and dialogs nobody sees", () => {
  it("stops waiting for a save that never gets an answer", () => {
    open();
    server.mockImplementation(() => new Promise<Response>(() => {}));
    void window.fetch("/api/sample", { method: "POST" });
    expect(isBusy()).toBe(true);
    vi.advanceTimersByTime(SAVE_LIMIT_MS + SAVE_SETTLE_MS);
    expect(isBusy()).toBe(false);
  });

  it("does not count a dialog that is not displayed", () => {
    open();
    const wrapper = add("div", { style: "display: none" });
    wrapper.appendChild(add("div", { role: "dialog" }));
    expect(isBusy()).toBe(false);
    wrapper.style.display = "";
    expect(isBusy()).toBe(true);
  });
});
