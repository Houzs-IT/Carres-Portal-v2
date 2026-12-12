import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { X } from "lucide-react";

// Carres: the hub slides this sheet with the motion package, which this app does not have. It slides up with the
// sheet-in keyframes (meetings.css) and closes on a pull down of the handle, as far or as fast as the hub's.
const DISMISS_DRAG_PX = 80;
const DISMISS_SPEED_PX_PER_MS = 0.5;

type CalendarFilterSheetProps = {
  isShown: boolean;
  onClose: () => void;
  query: string;
  onQueryChange: (value: string) => void;
  children: ReactNode;
};

export function CalendarFilterSheet({ isShown, onClose, query, onQueryChange, children }: CalendarFilterSheetProps) {
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const dragStart = useRef<{ y: number; at: number } | null>(null);
  if (!isShown) return null;
  const onHandleDown = (event: PointerEvent<HTMLDivElement>) => {
    dragStart.current = { y: event.clientY, at: event.timeStamp };
  };
  const onHandleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStart.current) return;
    const offsetPx = Math.max(0, event.clientY - dragStart.current.y);
    // Captured only once it is a drag, so a tap on Close still clicks Close.
    if (offsetPx > 4 && !event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.setPointerCapture(event.pointerId);
    setDragOffsetPx(offsetPx);
  };
  const onHandleUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = dragStart.current;
    dragStart.current = null;
    setDragOffsetPx(0);
    if (!start) return;
    const offsetPx = event.clientY - start.y;
    const speed = offsetPx / Math.max(1, event.timeStamp - start.at);
    if (offsetPx > DISMISS_DRAG_PX || (offsetPx > 0 && speed > DISMISS_SPEED_PX_PER_MS)) onClose();
  };
  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40 animate-[sheet-fade-in_200ms_ease-out] motion-reduce:animate-none lg:hidden" onClick={onClose} />
      <aside aria-label="Calendar filters" style={dragOffsetPx ? { transform: `translateY(${dragOffsetPx}px)` } : undefined}
        className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85dvh] flex-col gap-3.5 overflow-auto overscroll-contain rounded-t-2xl bg-surface p-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl animate-[sheet-in_220ms_cubic-bezier(0.2,0,0,1)] motion-reduce:animate-none lg:!hidden">
        <div className="-mx-4 flex touch-none flex-col px-4" onPointerDown={onHandleDown} onPointerMove={onHandleMove} onPointerUp={onHandleUp} onPointerCancel={onHandleUp}>
          <span className="mx-auto mb-1 h-1 w-10 rounded-full bg-border" aria-hidden="true" />
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-semibold text-ink">Filters</h2>
            <button type="button" aria-label="Close filters" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-ink-secondary hover:bg-surface-2" onClick={onClose}><X size={20} /></button>
          </div>
        </div>
        <input aria-label="Search meetings" placeholder="Search meetings" className="h-11 w-full flex-none rounded-full border border-border bg-surface-2 px-4 text-[16px] sm:hidden" value={query} onChange={(event) => onQueryChange(event.target.value)} />
        {children}
      </aside>
    </>
  );
}
