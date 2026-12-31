import { act, cleanup, render, renderHook, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("../lib/errorReporter", () => ({ reportClientError: vi.fn() }));

import { holdLeaveGuard, resetLeaveGuardForTests } from "../lib/leaveGuard";
import { busyFor, installBusyWatch, trackSave } from "../lib/autoUpdate";
import { useReloadResume } from "../mobile/reloadResume";
import { reportClientError } from "../lib/errorReporter";
import { ChunkReloadBoundary } from "./RouteFallback";

function Missing(): never {
  throw new Error("Importing a module script failed");
}

afterEach(() => {
  cleanup();
  resetLeaveGuardForTests();
  sessionStorage.clear();
  vi.restoreAllMocks();
});

describe("a missing page file while something is unsaved", () => {
  it.each([
    ["a guarded form", () => void holdLeaveGuard()],
    ["an upload on its way", () => void trackSave()],
  ])("with %s, does not reload by itself and reports nothing", async (_name, make) => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    make();
    render(
      <ChunkReloadBoundary>
        <Missing />
      </ChunkReloadBoundary>,
    );
    await act(async () => {});
    // No recovery was spent, so nothing reloaded.
    expect(sessionStorage.getItem("chunk-recovered-at")).toBeNull();
    expect(screen.getByRole("button")).toBeTruthy();
    expect(reportClientError).not.toHaveBeenCalled();
  });
});

describe("a phone screen kept in memory, with nothing typed", () => {
  it("still repairs a missing page file by itself, and has nothing to warn about", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    installBusyWatch()(); // forgets the upload the case above left open
    renderHook(() => useReloadResume("service", true, "tab"));
    expect(busyFor("refresh")).toBe(false);
    render(
      <ChunkReloadBoundary>
        <Missing />
      </ChunkReloadBoundary>,
    );
    await act(async () => {});
    expect(sessionStorage.getItem("chunk-recovered-at")).not.toBeNull();
  });
});
