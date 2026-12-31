import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { installBusyWatch, isBusy } from "../lib/autoUpdate";
import { runBeforeManualReload } from "../lib/beforeManualReload";
import { useReloadResume, useResumedTab } from "./reloadResume";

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
