import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

let open = false;
const setOpen = vi.fn((v: boolean) => { open = v; });
vi.mock("./ShellTasks", () => ({
  default: () => <div data-testid="shell-tasks-stub">tasks</div>,
  useShellTasks: (select: (s: { open: boolean; setOpen: (v: boolean) => void }) => unknown) => select({ open, setOpen }),
  useTasksLeft: () => 5,
}));
vi.mock("@/components/kit/Drawer", () => ({ rememberPanelOpener: () => {} }));
vi.mock("@/components/carres/MIcon", () => ({ default: () => null }));

import EngineTasksDock from "./EngineTasksDock";

describe("EngineTasksDock (owner, 14 Dec 2026)", () => {
  beforeEach(() => { open = false; setOpen.mockClear(); });

  it("hidden, a Tasks tab with today's number opens the panel", () => {
    render(<EngineTasksDock />);
    const tab = screen.getByTestId("engine-tasks-tab");
    expect(tab).toHaveTextContent("Tasks");
    expect(tab).toHaveTextContent("5");
    fireEvent.click(tab);
    expect(setOpen).toHaveBeenCalledWith(true);
  });

  it("open, it shows the shell's own Tasks panel", () => {
    open = true;
    render(<EngineTasksDock />);
    expect(screen.getByTestId("shell-tasks-stub")).toBeInTheDocument();
    expect(screen.queryByTestId("engine-tasks-tab")).toBeNull();
  });
});
