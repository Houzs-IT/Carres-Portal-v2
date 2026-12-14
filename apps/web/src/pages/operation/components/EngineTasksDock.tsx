import MIcon from "@/components/carres/MIcon";
import { rememberPanelOpener } from "@/components/kit/Drawer";
import ShellTasks, { useShellTasks, useTasksLeft } from "./ShellTasks";

/**
 * The Tasks panel beside a Houzs (engine) page (owner, 14 Dec 2026: "the button that can hide and expand Tasks").
 *
 * On an engine page Houzs draws its own top bar inside the frame, so the Carres header and its `Tasks` pill are not
 * there. This dock gives the page the same panel at the right: open, it is the shell's own Tasks card (its `›` hides
 * it); hidden, a slim `Tasks {n}` tab stays at the right edge and opens it again. Open or hidden is the same
 * remembered choice as on the Carres pages.
 */
export default function EngineTasksDock() {
  const open = useShellTasks((s) => s.open);
  const setOpen = useShellTasks((s) => s.setOpen);
  const left = useTasksLeft();
  if (open) {
    return (
      <div data-testid="engine-tasks-dock" className="flex min-h-0 shrink-0 py-2 pr-2">
        <ShellTasks />
      </div>
    );
  }
  return (
    <button
      type="button"
      data-testid="engine-tasks-tab"
      aria-label="Show tasks"
      title="Show tasks"
      onClick={(event) => { rememberPanelOpener("Tasks", event.currentTarget); setOpen(true); }}
      className="flex w-9 shrink-0 flex-col items-center gap-2 border-l border-c-head-line bg-white pt-3 text-[13px] font-medium text-c-secondary hover:bg-c-hover hover:text-c-ink"
    >
      <MIcon name="right_panel_open" size={18} />
      <span style={{ writingMode: "vertical-rl" }}>Tasks</span>
      {left != null && left > 0 && <span className="text-meta font-medium tabular-nums">{left}</span>}
    </button>
  );
}
