/* The Delivery Planning export left Customer Name, Address, Phone and most dates
   blank or "(none)": a cell drawn as JSX has no text to export, so its column
   must give its own export value. */
import { cleanup, render } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, test, vi } from "vitest";
import type { GridColumn } from "../../../components/DataGridCompat";
import type { PlanningOrder } from "../lib/delivery-planning-queries";

const grid = vi.hoisted(() => ({ columns: [] as unknown[] }));
vi.mock("../../../components/DataGridCompat", () => ({
  DataGridCompat: (p: { columns: unknown[] }) => { grid.columns = p.columns; return null; },
}));
vi.mock("../lib/authed-fetch", async (orig) => ({
  ...(await orig<typeof import("../lib/authed-fetch")>()),
  authedFetch: () => new Promise(() => undefined),
}));
vi.mock("./NotifyDialog", () => ({ useNotify: () => vi.fn() }));
vi.mock("./ConfirmDialog", () => ({ useConfirm: () => vi.fn() }));
vi.mock("../../../hooks/useStaffLookup", () => ({ useStaffLookup: () => ({ nameOf: () => "" }) }));

import { DeliveryPlanningBoard } from "./DeliveryPlanningBoard";

afterEach(cleanup);

const order = {
  row_type: "so", so_doc_no: "SO-1", debtor_name: "Ada", debtor_code: "C-1", phone: "+60123456789",
  address: "1 Jalan Satu", branding: "BRAND", so_ref: "R-1", warehouse_code: "WH-1", so_date: "2026-12-01",
  amended_delivery_date: "2026-12-20", do_date: null, stock_remark: "READY", stock_status: "ready",
  delivery_orders: [{ id: "d1", do_number: "DO-1" }, { id: "d2", do_number: "DO-2" }], related_do_nos: [], po_nos: ["PO-1"], crew: null,
} as unknown as PlanningOrder;

test("the columns staff read on the board carry their value into the export", () => {
  const props = { orders: [order], counts: {}, regionTabs: [], activeRegion: "ALL", isLoading: false, sched: { isPending: false, mutate: vi.fn() }, selectedKeys: new Set(), drivers: [], lorries: [], storageKey: "t" };
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <MemoryRouter><DeliveryPlanningBoard {...(props as unknown as Parameters<typeof DeliveryPlanningBoard>[0])} /></MemoryRouter>
    </QueryClientProvider>,
  );
  const columns = grid.columns as GridColumn<PlanningOrder>[];
  const exported = (key: string) => columns.find((c) => c.key === key)?.exportValue?.(order);
  expect(columns.filter((c) => c.label && !c.exportValue).map((c) => c.key)).toEqual([]);
  expect(["debtor_name", "address", "branding", "so_ref", "warehouse", "do", "po_nos", "do_date"].map(exported))
    .toEqual(["Ada", "1 Jalan Satu", "BRAND", "R-1", "WH-1", "DO-1, DO-2", "PO-1", ""]);
  expect(String(exported("phone"))).toContain("6789");
  expect(String(exported("so_date"))).toMatch(/2026/);
  expect(String(exported("amended_delivery_date"))).toMatch(/2026/);
});
