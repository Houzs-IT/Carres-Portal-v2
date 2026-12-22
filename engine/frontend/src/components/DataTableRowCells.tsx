import { Fragment, cloneElement, isValidElement, memo, type CSSProperties, type ReactElement, type ReactNode } from "react";
import { carresDateText } from "../carres/carresDate";
import { cn } from "../lib/utils";
import { parsePxWidth } from "./dataTableHelpers";
import type { Column } from "./dataTableTypes";

/* One mark for "nothing here" in every table (owner 2026-09-25): a cell that
   renders nothing reads as a dash, not as a blank a user might think failed. */
/* Carres (owner 21 Dec 2026, "follow current"): an empty table cell shows Houzs's "—"; a record page says Not provided. */
const showDash = (node: ReactNode): ReactNode =>
  node == null || node === "" || node === false ? "—" : carresDateCell(node);

/* Carres (owner 9-22 Dec 2026, one date look on every list): a cell that shows only a date, "2026/08/16" or
   "2026/08/16 14:30" (the shared fmtDate / fmtDateTime), shows "16 Aug, Sun" / "16 Aug, Sun 14:30" on screen.
   Screen only: Export, filters, sorting and every other reader keep the column's own value. */
const YMD = /^(\d{4})\/(\d{2})\/(\d{2})( \d{2}:\d{2})?$/;
function carresDateString(v: string): string | null {
  const m = YMD.exec(v.trim());
  if (!m) return null;
  const t = carresDateText(`${m[1]}-${m[2]}-${m[3]}`);
  return t ? `${t}${m[4] ?? ""}` : null;
}
function carresDateCell(node: ReactNode): ReactNode {
  if (typeof node === "string") return carresDateString(node) ?? node;
  if (isValidElement(node)) {
    const kids = (node.props as { children?: ReactNode }).children;
    if (typeof kids === "string") {
      const t = carresDateString(kids);
      if (t) return cloneElement(node as ReactElement<{ children?: ReactNode }>, undefined, t);
    }
  }
  return node;
}

/* SCROLL PERF (owner 2026-10-21 "滚动变顺" step 2): the DATA cells of one row.
   The <tr>, its selection checkbox, expand chevron, click/drag handlers and
   selected/hover classes stay in the parent (DataTable) — those are cheap and
   depend on per-row state (selected / expanded / drag) that changes often. The
   35-odd data cells (which include the crew pickers and every formatted value)
   are the EXPENSIVE part, and they are a pure function of (row, columns, layout):
   calling the same column render fns on the same row yields the same cells. So
   they live in this memoised component whose props are exactly those inputs — all
   referentially stable in the parent (row object stable until a refetch; columns
   / widths / sticky arrays are useMemo'd; the rest are primitives). A scroll-window
   change re-renders DataTable, but every row whose data and the table's
   columns/layout are unchanged now SKIPS re-rendering its cells — the
   Google-Sheet-smooth win. Output is byte-identical to rendering inline: memoising
   on exactly the inputs the cells read introduces no staleness (any pre-existing
   staleness from a caller's incomplete columns-memo deps is preserved exactly,
   since an unchanged columns identity means the same closures).

   Lives in its own module so the already-large DataTable.tsx does not grow past
   its file-size ceiling. */
function DataRowCellsInner<T>({
  row, columns, widths, stickyLeft, stickyRight, stickyCount, stickyRightCount,
  cellPad, wrapOn, fillerAt, fillerCount, stickyBg, firstColGutter,
}: {
  row: T;
  columns: Column<T>[];
  widths: Record<string, number>;
  stickyLeft: Array<number | undefined>;
  stickyRight: Array<number | undefined>;
  stickyCount: number;
  stickyRightCount: number;
  cellPad: string;
  wrapOn: boolean;
  fillerAt: number;
  fillerCount: number;
  stickyBg: string;
  /* The first data column gets the leading gutter only when no select / chevron
     cell sits before it (that cell owns the gutter otherwise). */
  firstColGutter: boolean;
}) {
  return (
    <>
      {columns.map((c, i) => {
        const isSticky = i < stickyCount;
        const isLastSticky = isSticky && i === stickyCount - 1;
        const isStickyRight = stickyRight[i] !== undefined;
        const isFirstStickyRight =
          isStickyRight && i === columns.length - stickyRightCount;
        const userW = widths[c.key];
        const cellStyle: CSSProperties = {};
        if (typeof userW === "number") {
          cellStyle.width = userW;
          cellStyle.minWidth = userW;
          cellStyle.maxWidth = userW;
        } else if (c.width) {
          cellStyle.width = c.width;
          // Same cap as the header cell: a px width means "clip here", never
          // "stretch to the longest value".
          const px = parsePxWidth(c.width);
          if (px != null) cellStyle.maxWidth = px;
        }
        if (isSticky) {
          cellStyle.position = "sticky";
          cellStyle.left = stickyLeft[i];
          cellStyle.zIndex = 20;
          cellStyle.background = stickyBg;
        } else if (isStickyRight) {
          cellStyle.position = "sticky";
          cellStyle.right = stickyRight[i];
          cellStyle.zIndex = 20;
          cellStyle.background = stickyBg;
        }
        // Full raw value as a native tooltip so a clipped cell stays readable on
        // hover. Strings only: numeric getValues are raw centi/ISO shapes.
        const rawVal = c.getValue?.(row);
        const cellTitle =
          typeof rawVal === "string" && rawVal !== "" ? rawVal : undefined;
        return (
          <Fragment key={c.key}>
            {i === fillerAt && fillerCount > 0 && <td aria-hidden className="border-b border-border-subtle p-0 group-hover:bg-primary-soft" />}
            <td
              data-col-key={c.key}
              style={cellStyle}
              title={cellTitle}
              className={cn(
                "border-b border-border-subtle text-[13px] text-ink transition-colors",
                cellPad,
                wrapOn
                  ? "whitespace-normal break-words align-top"
                  : "overflow-hidden text-ellipsis whitespace-nowrap",
                "group-hover:bg-primary-soft",
                c.align === "right" && "text-right",
                c.align === "center" && "text-center",
                i === 0 && firstColGutter && "pl-5",
                i === columns.length - 1 && "pr-5",
                isLastSticky && "border-r border-border",
                isFirstStickyRight && "border-l border-border",
                c.className
              )}
            >
              {showDash(c.render(row))}
            </td>
          </Fragment>
        );
      })}
      {fillerAt === columns.length && fillerCount > 0 && (
        <td aria-hidden className="border-b border-border-subtle p-0 group-hover:bg-primary-soft" />
      )}
    </>
  );
}
/* memo keeps the generic signature (React.memo erases it on its own). */
export const DataRowCells = memo(DataRowCellsInner) as typeof DataRowCellsInner;
