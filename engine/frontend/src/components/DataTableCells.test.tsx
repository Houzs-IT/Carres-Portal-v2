import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { DataTable, type Column } from "./DataTable";

/* Owner 2026-09-25: an empty cell reads as a dash everywhere; a header can
   say what its column means. */

type Row = { id: string; party: string; ref: string | null };
const rows: Row[] = [
  { id: "a", party: "Alpha", ref: "PO-1" },
  { id: "b", party: "Bravo", ref: null },
];
const columns: Column<Row>[] = [
  { key: "party", label: "Party", render: (r) => r.party, getValue: (r) => r.party },
  { key: "ref", label: "Customer ref", description: "The customer's own PO number", render: (r) => r.ref, getValue: (r) => r.ref ?? "" },
];

beforeEach(() => {
  localStorage.clear();
  Object.defineProperty(window, "innerWidth", { configurable: true, value: 1280 });
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: vi.fn((query: string) => ({
      matches: false, media: query, onchange: null,
      addEventListener: vi.fn(), removeEventListener: vi.fn(),
      addListener: vi.fn(), removeListener: vi.fn(), dispatchEvent: vi.fn(),
    })),
  });
});
afterEach(cleanup);

describe("DataTable cells", () => {
  // Carres (owner 21 Dec 2026, "follow current"): an empty table cell shows Houzs's dash.
  it("shows a dash where a cell renders nothing", () => {
    render(<DataTable tableId="cells-dash" columns={columns} rows={rows} getRowKey={(r) => r.id} />);
    const cell = document.querySelector('tr[data-rowkey="b"] td[data-col-key="ref"]')!;
    expect(cell.textContent).toBe("—");
  });

  it("shows a date-only cell as the Carres date, \"16 Aug, Sun\"", () => {
    const cols = [{ key: "d", label: "Date", getValue: (r: { d: string }) => r.d, render: (r: { d: string }) => r.d }];
    render(<DataTable tableId="cells-date" columns={cols} rows={[{ d: "2026/08/16" }, { d: "2025/12/21 14:30" }]} getRowKey={(r) => r.d} />);
    const text = [...document.querySelectorAll('td[data-col-key="d"]')].map((c) => c.textContent);
    expect(text).toEqual(["16 Aug, Sun", "21 Dec 2025, Sun 14:30"]);
  });

  it("shows a column's description when its header is hovered", () => {
    render(<DataTable tableId="cells-desc" columns={columns} rows={rows} getRowKey={(r) => r.id} />);
    expect(screen.getByTitle("The customer's own PO number").textContent).toContain("Customer Ref");
  });

  it("takes a column's description from the shared list when the page gives none", () => {
    const cols: Column<Row>[] = [{ key: "balance", label: "Balance", render: (r) => r.party, getValue: (r) => r.party }];
    render(<DataTable tableId="sales-orders-v2" columns={cols} rows={rows} getRowKey={(r) => r.id} />);
    expect(screen.getByTitle(/^Order total minus payments received/).textContent).toContain("Balance");
  });
});
