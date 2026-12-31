import { readFileSync } from "node:fs";
import { join } from "node:path";
import { MemoryRouter } from "react-router-dom";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const { useVersionCheck } = vi.hoisted(() => ({
  useVersionCheck: vi.fn((): { updateReady: boolean; latest?: string } => ({ updateReady: false })),
}));
vi.mock("../hooks/useVersionCheck", () => ({ useVersionCheck }));
vi.mock("../lib/errorReporter", () => ({ reportClientError: vi.fn() }));

const src = (p: string) => readFileSync(join(process.cwd(), "src", p), "utf8");

/** Fresh module graph per test: lib/staleBuild's failure flag is a module-level
 *  latch, so one test tripping it would decide every later one. */
async function mount({ updateReady, latest }: { updateReady: boolean; latest?: string }) {
  vi.resetModules();
  useVersionCheck.mockReturnValue({ updateReady, latest });
  const stale = await import("../lib/staleBuild");
  const { NewVersionBanner } = await import("./NewVersionBanner");
  const dispose = stale.installChunkFailureWatch();
  render(
    <MemoryRouter>
      <NewVersionBanner />
    </MemoryRouter>,
  );
  return { dispose };
}

function dispatchPreloadError(message: string) {
  const event = new Event("vite:preloadError", { cancelable: true });
  (event as Event & { payload?: unknown }).payload = new Error(message);
  // act(): the store notifies from outside React (Vite's helper is not a React
  // event), which is exactly why the banner reads it through useSyncExternalStore.
  act(() => {
    window.dispatchEvent(event);
  });
}

const CHUNK_GONE =
  "Failed to fetch dynamically imported module: https://erp.houzscentury.com/assets3/purchase-order-pdf-AbC123.js";

describe("NewVersionBanner", () => {
  const disposers: Array<() => void> = [];
  afterEach(() => {
    while (disposers.length) disposers.pop()!();
    cleanup();
  });

  it("shows nothing when the build is current and nothing has failed", async () => {
    disposers.push((await mount({ updateReady: false })).dispose);
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("offers the upgrade when a poll finds a newer build", async () => {
    disposers.push((await mount({ updateReady: true })).dispose);
    expect(screen.getByText(/A newer version is ready/)).toBeTruthy();
    expect(screen.getByRole("button", { name: /Refresh now/ })).toBeTruthy();
  });

  it("appears on a FAILED dynamic import even when no poll has noticed yet", async () => {
    // The 55-site hole. An `await import()` inside an async click handler is
    // caught by that handler's own try/catch, so it reaches no error boundary
    // and no unhandledrejection listener: before this, an operator clicking
    // Print after a deploy got a raw "Failed to fetch dynamically imported
    // module: …/assets3/purchase-order-pdf-AbC123.js" toast, and clicking again
    // failed identically forever with nothing on screen offering a way out.
    disposers.push((await mount({ updateReady: false })).dispose);
    expect(screen.queryByRole("status")).toBeNull();

    dispatchPreloadError(CHUNK_GONE);

    expect(screen.getByText(/This tab is on an older version/)).toBeTruthy();
    expect(screen.getByText(/refresh to finish that action/)).toBeTruthy();
  });

  it("stays hidden when the failing module merely threw while evaluating", async () => {
    disposers.push((await mount({ updateReady: false })).dispose);
    dispatchPreloadError("Cannot read properties of undefined (reading 'jsPDF')");
    expect(screen.queryByRole("status")).toBeNull();
  });
});

describe("NewVersionBanner is mounted where BOTH surfaces see it", () => {
  it("is mounted from main.tsx and not from the desktop-only App", () => {
    // AuthGate renders MobileApp INSTEAD of App, so a mount inside App() reached
    // the desktop shell only and all 28 lazy mobile screens got no warning at
    // all — half the product, and the half used in the field.
    expect(src("main.tsx")).toContain("<NewVersionBanner />");
    expect(src("App.tsx")).not.toContain("<NewVersionBanner");
    expect(src("auth/AuthGate.tsx")).toContain("<MobileApp />");
  });
});

describe("the bar cannot cover a button on a phone", () => {
  it("sits in the page flow above the app, and pushes the phone app down", async () => {
    const { dispose } = await mount({ updateReady: true });
    const bar = screen.getByRole("status");
    expect(bar.className).toContain("relative");
    expect(bar.className).not.toMatch(/(^| )(fixed|absolute)( |$)/);
    expect(src("main.tsx").indexOf("<NewVersionBanner />")).toBeLessThan(src("main.tsx").indexOf("<AuthGate>\n"));
    expect(src("index.css")).toContain('.hz-m[style*="position: fixed"]');
    expect(document.documentElement.style.getPropertyValue("--version-bar-h")).not.toBe("");
    dispose();
  });
});

describe("inside the portal only the portal's bar speaks", () => {
  afterEach(() => {
    cleanup();
    vi.doUnmock("../carres/embed");
  });

  it("hides the ordinary bar, tells the portal, and keeps the failed-action message", async () => {
    const posted = vi.spyOn(window.parent, "postMessage").mockImplementation(() => {});
    vi.doMock("../carres/embed", () => ({ carresPortalOrigin: () => "https://portal.example.test" }));
    const { dispose } = await mount({ updateReady: true, latest: "ccc" });
    expect(screen.queryByRole("status")).toBeNull();
    expect(posted).toHaveBeenCalledWith(
      { type: "carres:version", version: "ccc", byItself: true },
      "https://portal.example.test",
    );
    dispatchPreloadError(CHUNK_GONE);
    expect(screen.getByRole("status")).toBeTruthy();
    dispose();
    posted.mockRestore();
  });
});

describe("NewVersionBanner and the person's work", () => {
  afterEach(() => cleanup());

  it("says it loads by itself, and Later puts the bar away", async () => {
    await mount({ updateReady: true });
    expect(screen.getByText(/It will load by itself when you are free/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Later" }));
    expect(screen.queryByRole("status")).toBeNull();
  });
});
