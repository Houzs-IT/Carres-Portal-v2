// @vitest-environment jsdom
import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { installBusyWatch, isBusy } from "../lib/autoUpdate";
import { useReloadResume } from "./reloadResume";

let off = () => {};
afterEach(() => {
  cleanup();
  off();
  document.body.innerHTML = "";
});

describe("a phone screen that changes without the address", () => {
  it("forgets what was done on the screen that was left", () => {
    off = installBusyWatch();
    const view = renderHook(({ screen }) => useReloadResume("orders", screen === "tab", screen), {
      initialProps: { screen: "tab" },
    });
    const field = document.body.appendChild(document.createElement("input"));
    field.value = "Test Customer";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    view.rerender({ screen: "so-detail" });
    field.remove();
    view.rerender({ screen: "tab" });
    expect(isBusy()).toBe(false);
  });
});
