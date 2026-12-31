import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { installBusyWatch, isBusy } from "../lib/autoUpdate";
import { runBeforeManualReload } from "../lib/beforeManualReload";
import { useReloadResume, useResumedTab, useSubScreen } from "./reloadResume";

describe("the phone app across a reload", () => {
  beforeEach(() => sessionStorage.clear());

  it("comes back to the Orders list it was taken from, once", () => {
    const before = renderHook(() => useReloadResume("orders", true, "tab"));
    runBeforeManualReload();
    before.unmount();
    const after = renderHook(() => useResumedTab());
    expect(after.result.current).toBe("orders");
    after.unmount();
    expect(renderHook(() => useResumedTab()).result.current).toBeNull();
  });

  it("holds the newer version on every other screen", () => {
    const off = installBusyWatch();
    for (const [tab, home] of [["service", true], ["calendar", true], ["orders", false]] as const) {
      const view = renderHook(() => useReloadResume(tab, home, "tab"));
      expect(isBusy()).toBe(true);
      view.unmount();
    }
    off();
  });
});

describe("a phone user without Orders", () => {
  beforeEach(() => sessionStorage.clear());

  it("is free on the Profile tab and comes back to it", () => {
    const off = installBusyWatch();
    const before = renderHook(() => useReloadResume("profile", true, "tab"));
    expect(isBusy()).toBe(false);
    runBeforeManualReload();
    before.unmount();
    expect(renderHook(() => useResumedTab()).result.current).toBe("profile");
    off();
  });

  it("waits inside a Profile sub-screen", () => {
    const off = installBusyWatch();
    const view = renderHook(({ home }) => useSubScreen(home), { initialProps: { home: false } });
    expect(isBusy()).toBe(true);
    view.rerender({ home: true });
    expect(isBusy()).toBe(false);
    view.unmount();
    off();
  });
});
