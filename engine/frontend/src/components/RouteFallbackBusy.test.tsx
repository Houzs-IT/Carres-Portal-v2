import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("../lib/errorReporter", () => ({ reportClientError: vi.fn() }));

import { holdLeaveGuard, resetLeaveGuardForTests } from "../lib/leaveGuard";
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
  it("does not reload by itself: the panel offers it instead", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    holdLeaveGuard();
    render(
      <ChunkReloadBoundary>
        <Missing />
      </ChunkReloadBoundary>,
    );
    await act(async () => {});
    // No recovery was spent, so nothing reloaded.
    expect(sessionStorage.getItem("chunk-recovered-at")).toBeNull();
    expect(screen.getByRole("button")).toBeTruthy();
  });
});
