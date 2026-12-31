/* Carres (owner 2026-12-23, plan point 10): every page that follows a Sales Order shows the same Operations PIC.
   The PIC is kept once, on the Sales Order; these pages read it through the row's Sales Order number(s). */
import type { Column } from "../components/DataTable";
import { OPS_PIC_LABEL, opsPicNamesOf } from "./opsPic";

export function opsPicColumn<T, L = never>(
  soDocsOf: (r: T) => string[],
  nameOf: (soDocNo: string) => string,
): Column<T, L> {
  return {
    key: "operations_pic",
    label: OPS_PIC_LABEL,
    width: "132px",
    disableSort: true,
    getValue: (r) => opsPicNamesOf(soDocsOf(r), nameOf),
    render: (r) => {
      const names = opsPicNamesOf(soDocsOf(r), nameOf);
      return <span className="text-[12.5px] text-ink-secondary">{names || "—"}</span>;
    },
  } as Column<T, L>;
}

/** Puts the column right after `afterKey` (the page's Sales Order column), else at the end. */
export function withOpsPicColumn<C extends { key: string }>(cols: C[], afterKey: string, col: C): C[] {
  const i = cols.findIndex((c) => c.key === afterKey);
  return i < 0 ? [...cols, col] : [...cols.slice(0, i + 1), col, ...cols.slice(i + 1)];
}
