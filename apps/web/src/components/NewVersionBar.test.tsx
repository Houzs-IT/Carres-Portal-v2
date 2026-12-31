import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LATER_MS, VERSION_CHECK_MS } from "@/lib/auto-update";

const check = vi.hoisted(() => vi.fn());
vi.mock("@/lib/build-info", () => ({ checkForUpdate: check }));

import NewVersionBar, { VERSION_WORDS } from "./NewVersionBar";

const mount = async (reload = vi.fn()) => {
  render(
    <MemoryRouter>
      <NewVersionBar reload={reload} />
    </MemoryRouter>,
  );
  await act(async () => {});
  return reload;
};

beforeEach(() => {
  vi.useFakeTimers();
  sessionStorage.clear();
  check.mockReset().mockResolvedValue({ state: "available", commit: "bbb" });
});
afterEach(() => vi.useRealTimers());

describe("NewVersionBar", () => {
  it("shows nothing for an up-to-date or unreadable answer", async () => {
    check.mockResolvedValue({ state: "unreachable" });
    await mount();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("shows one bar, hides it 30 minutes on Later, then brings it back", async () => {
    await mount();
    expect(screen.getByRole("status")).toHaveTextContent(`${VERSION_WORDS.ready} ${VERSION_WORDS.byItself}`);
    fireEvent.click(screen.getByText(VERSION_WORDS.later));
    expect(screen.queryByRole("status")).toBeNull();
    await act(async () => void vi.advanceTimersByTime(LATER_MS));
    expect(screen.getByRole("status")).toBeTruthy();
  });

  it("checks again every 2 minutes", async () => {
    await mount();
    const before = check.mock.calls.length;
    await act(async () => void vi.advanceTimersByTime(VERSION_CHECK_MS));
    expect(check.mock.calls.length).toBe(before + 1);
  });

  it("Refresh now asks first only when something would be lost", async () => {
    const ask = vi.spyOn(window, "confirm").mockReturnValue(false);
    const reload = await mount();
    fireEvent.click(screen.getByText(VERSION_WORDS.refresh));
    expect(reload).toHaveBeenCalledTimes(1);
    expect(ask).not.toHaveBeenCalled();
    const frame = document.body.appendChild(document.createElement("iframe"));
    fireEvent.click(screen.getByText(VERSION_WORDS.refresh));
    expect(ask).toHaveBeenCalledWith(VERSION_WORDS.confirm);
    expect(reload).toHaveBeenCalledTimes(1);
    frame.remove();
  });
});
