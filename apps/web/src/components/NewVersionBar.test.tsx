import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FRAME_ANSWER_MS, LATER_MS, VERSION_CHECK_MS, watchEngineFrame } from "@/lib/auto-update";

const check = vi.hoisted(() => vi.fn());
vi.mock("@/lib/build-info", () => ({ checkForUpdate: check }));

import NewVersionBar, { VERSION_WORDS } from "./NewVersionBar";

const mount = async (reload = vi.fn(), at = "/") => {
  render(
    <MemoryRouter initialEntries={[at]}>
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

  it("Refresh now asks first when the engine page does not answer", async () => {
    const ask = vi.spyOn(window, "confirm").mockReturnValue(false);
    const reload = await mount();
    const frame = document.body.appendChild(document.createElement("iframe"));
    const stop = watchEngineFrame(frame, "https://engine.example.test");
    vi.spyOn(frame.contentWindow!, "postMessage").mockImplementation(() => {});
    fireEvent.click(screen.getByText(VERSION_WORDS.refresh));
    await act(async () => void vi.advanceTimersByTime(FRAME_ANSWER_MS));
    expect(ask).toHaveBeenCalledWith(VERSION_WORDS.confirm);
    expect(reload).not.toHaveBeenCalled();
    stop();
    frame.remove();
  });

  it.each(["/pay/success", "/pay/cancelled", "/delivery-link/sample-token"])("shows no staff message on %s", async (at) => {
    await mount(vi.fn(), at);
    expect(screen.queryByRole("status")).toBeNull();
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

describe("the engine page has the newer version", () => {
  const SITE = "https://engine.example.test";
  const tell = (frame: HTMLIFrameElement, data: object, origin = SITE) =>
    act(async () => {
      window.dispatchEvent(new MessageEvent("message", { origin, source: frame.contentWindow, data }));
    });

  it("shows the portal's one bar for it, and takes it away with the page", async () => {
    check.mockResolvedValue({ state: "current" });
    await mount();
    const frame = document.body.appendChild(document.createElement("iframe"));
    let stop = () => {};
    act(() => {
      stop = watchEngineFrame(frame, SITE);
    });
    await tell(frame, { type: "carres:version", version: "ccc", byItself: true }, "https://other.example.test");
    expect(screen.queryByRole("status")).toBeNull();
    await tell(frame, { type: "carres:version", version: "ccc", byItself: true });
    expect(screen.getByRole("status")).toHaveTextContent(`${VERSION_WORDS.ready} ${VERSION_WORDS.byItself}`);
    act(() => stop());
    expect(screen.queryByRole("status")).toBeNull();
    frame.remove();
  });
});
