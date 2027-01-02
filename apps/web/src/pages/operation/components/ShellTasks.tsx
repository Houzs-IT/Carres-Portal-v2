/**
 * ShellTasks — the Tasks panel on the right of EVERY Operations page (Carres
 * Layout Standard §1 and §3.3, owner-confirmed template 2026-10-08; owner
 * answer 2026-10-08: the right side is the Tasks panel only — Calendar and
 * Activity leave the shell).
 *
 *   ┌ OCT ┐ Tasks  Thursday · 5 left                         ›
 *   └ 8  ┘
 *   (the Tasks list — module, week, sections, rows)
 *
 * A 340px white card on the canvas. `›` hides it; the shell header then shows
 * a `Tasks 5` pill that opens it again. The choice is remembered per browser.
 * With a task open the card stays 340 at every desktop width wide, so a task takes no
 * room from the list (03 §8); from 1280 it may use the spare width.
 */
import { useEffect, useRef } from "react";
import { ContextualPanelSurface, rememberPanelOpener } from "@/components/kit/Drawer";
import { create } from "zustand";
import { useToday } from "@/lib/use-today";
import MIcon from "@/components/carres/MIcon";
import NewTask from "../tasks/NewTask";
import TasksArea from "../tasks/TasksArea";
import { useTasksHost } from "../tasks/tasks-host";
import { useOpenWorkSet } from "../use-open-work";
import { todoOn } from "../tasks/task-cards";
import { myTasks } from "../tasks/tasks-model";

const KEY = "shell-tasks-open";

function readOpen(): boolean {
  try {
    /* Open on a wide screen unless the person chose otherwise (03 §1: Tasks
       opens by itself from 1280 wide; under 1280 the list keeps the room). */
    const stored = localStorage.getItem(KEY);
    return stored ? stored === "1" : window.innerWidth >= 1280;
  } catch {
    return true;
  }
}

export const useShellTasks = create<{
  open: boolean;
  setOpen: (open: boolean) => void;
  /** Pages that place their own `Tasks` pill in their toolbar (the list and
   *  the order detail, per the screenshots). The header shows its fallback
   *  pill only while none does. */
  pillHosts: number;
  hostPill: () => () => void;
  /** Pages that ARE the tasks (Workspace): the panel and its pill step aside
   *  there, so one task is never open in two places at once. */
  pageHosts: number;
  hostPage: () => () => void;
}>((set) => ({
  open: readOpen(),
  pillHosts: 0,
  pageHosts: 0,
  hostPage: () => {
    set((s) => ({ pageHosts: s.pageHosts + 1 }));
    return () => set((s) => ({ pageHosts: s.pageHosts - 1 }));
  },
  hostPill: () => {
    set((s) => ({ pillHosts: s.pillHosts + 1 }));
    return () => set((s) => ({ pillHosts: s.pillHosts - 1 }));
  },
  setOpen: (open) => {
    try {
      localStorage.setItem(KEY, open ? "1" : "0");
    } catch {
      /* a blocked storage may not break the panel */
    }
    set({ open });
  },
}));

/** The signed-in person's `To do` for today: the very list the panel opens
 *  on (`todoOn`), so the title, the button and the `To do` tab say one
 *  number. Null while loading or failed: never a guessed number. */
export function useTasksLeft(): number | null {
  const { items, myUserId, generatedOn, hasData, error } = useOpenWorkSet();
  if (!hasData || error || !generatedOn) return null;
  return todoOn(myTasks(items, myUserId), generatedOn, generatedOn).length;
}

/** The `Tasks 5` pill that re-opens a hidden panel (Layout Standard §1: "a
 *  small pill in the toolbar opens them again"). A page puts it at the end of
 *  its own toolbar; `fallback` is the shell header's copy for pages that do
 *  not, shown only while no page hosts one. */
export function TasksPill({ fallback = false }: { fallback?: boolean } = {}) {
  const open = useShellTasks((s) => s.open);
  const setOpen = useShellTasks((s) => s.setOpen);
  const hosts = useShellTasks((s) => s.pillHosts);
  const hostPill = useShellTasks((s) => s.hostPill);
  useEffect(() => (fallback ? undefined : hostPill()), [fallback, hostPill]);
  const left = useTasksLeft();
  const pageHosts = useShellTasks((s) => s.pageHosts);
  if (open || pageHosts > 0 || (fallback && hosts > 0)) return null;
  return (
    <button
      type="button"
      onClick={(event) => { rememberPanelOpener("Tasks", event.currentTarget); setOpen(true); }}
      data-testid="tasks-pill"
      /* Below 768px the phone top bar carries its own Tasks door, so the
         pill hides there: one Tasks control per screen. */
      className="flex h-8 shrink-0 items-center gap-1.5 rounded-control bg-transparent px-2.5 text-[13px] font-medium text-c-secondary hover:bg-c-hover hover:text-c-ink max-[767px]:hidden"
    >
      <MIcon name="right_panel_open" size={18} />
      Tasks
      {left != null && left > 0 && (
        <span className="text-meta font-medium tabular-nums text-c-secondary">{left}</span>
      )}
    </button>
  );
}

export default function ShellTasks() {
  const open = useShellTasks((s) => s.open);
  const setOpen = useShellTasks((s) => s.setOpen);
  const guard = useTasksHost((s) => s.guard);
  const left = useTasksLeft();
  const pageHosts = useShellTasks((s) => s.pageHosts);
  const tasksRequest = useTasksHost((s) => s.tasksRequest);
  const lastRequest = useRef(tasksRequest);
  useEffect(() => {
    // A request is an event, not a persisted open preference. Remounting the
    // shell must not replay an old reminder over a new form.
    if (lastRequest.current !== tasksRequest && pageHosts === 0) setOpen(true);
    lastRequest.current = tasksRequest;
  }, [tasksRequest, pageHosts, setOpen]);
  const today = useToday();
  if (pageHosts > 0) return null;
  const weekday = new Date(`${today}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" });
  const panel = (
    <aside
      aria-label="Tasks"
      data-testid="shell-tasks"
      className={`max-[1099px]:!w-full max-[1099px]:flex-1 flex min-h-0 shrink-0 flex-col overflow-hidden rounded-lg bg-white ring-1 ring-inset ring-c-border ${
        /* Current fixed340px panel: opening a task keeps the same canvas. */
        "w-[340px]"
      }`}
    >
      {/* The line is drawn inside the card (an inset ring), so this 36px title row
          starts level with the page toolbar, as the Summary title does (CSidePanel). */}
      <div className="flex h-9 shrink-0 items-center gap-1.5 px-3.5">
        <span className="flex min-w-0 flex-1 items-baseline gap-1.5 whitespace-nowrap">
          <span className="text-[11px] font-bold uppercase tracking-[.08em] text-c-heading">Tasks</span>
          <span className="truncate text-meta text-c-muted">
            {weekday}
            {left != null ? ` · ${left} left` : ""}
          </span>
        </span>
        {/* `+ Task`: a task for yourself or a colleague (Workspace MASTER, Jess 2026-10-14). */}
        <NewTask />
        <button
          type="button"
          onClick={() => guard(() => setOpen(false))}
          aria-label="Hide tasks"
          title="Hide tasks"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-c-muted hover:bg-c-hover"
        >
          <MIcon name="chevron_right" size={20} />
        </button>
      </div>
      {/* 10px under the title, so the body starts level with the table (v12 Shell). */}
      <div className="mt-2.5 flex min-h-0 flex-1 flex-col">
        <TasksArea onClose={() => setOpen(false)} fill bare />
      </div>
    </aside>
  );
  return <ContextualPanelSurface panel="Tasks" open={open} onHide={() => guard(() => setOpen(false))}>{panel}</ContextualPanelSurface>;
}
