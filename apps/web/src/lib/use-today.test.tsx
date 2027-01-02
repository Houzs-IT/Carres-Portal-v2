/**
 * Screens left open while the day, the month and the year turn. The clock runs
 * from 31 December 2026 23:59 to 1 January 2027, Malaysia time.
 */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Order } from "@carres/shared";

const net = vi.hoisted(() => ({ statementReads: 0, orders: [] as unknown[] }));
vi.mock("@/lib/queries", () => ({
  useOrders: () => ({ data: { orders: net.orders }, isLoading: false }),
  useBdDealers: () => ({ data: { dealers: [{ id: "d-1", name: "Ace Furniture" }] } }),
  useSalespersons: () => ({ data: { salespersons: [] } }),
  useOutlets: () => ({ data: { outlets: [] } }),
  usePrincipalDealers: () => ({ data: { dealers: [] } }),
}));
vi.mock("@/pages/dealer/pos/PosOrderDetail", () => ({ default: () => null }));
vi.mock("@/lib/api", () => ({
  apiFetch: vi.fn(async () => {
    net.statementReads += 1;
    return {
      today: new Date(Date.now() + 8 * 3_600_000).toISOString().slice(0, 10),
      dealer: { id: "d-1", name: "Ace Furniture" },
      quotas: [], orders: [], payments: [],
    };
  }),
}));

import BdOrdersBoard from "@/pages/bd/BdOrdersBoard";
import BarCalendar from "@/components/kit/BarCalendar";
import CommissionPage from "@/pages/dealer/commission/CommissionPage";
import OrderStatusPage, { ORDER_STATUS_PIN } from "@/pages/dealer/pos/OrderStatusPage";

const order = (so: number, placedAt: string) => ({
  id: `o-${so}`, so, status: "place", channel: "dealer", dealerId: "d-1", outletId: null, salespersonId: null,
  customer: { name: "Probe Customer", phone: "0", address: "", addressUnknown: false },
  delivery: { date: null, proceedDate: null, dateTbd: false },
  paid: 0, totalAmount: 100, operationStage: null, sourceSystem: null, placedAt, lineCount: 1,
}) as unknown as Order;

/** The month between the two arrows. */
const monthShown = () => screen.getByRole("button", { name: "Next month" }).previousElementSibling?.textContent;
const next = () => fireEvent.click(screen.getByRole("button", { name: "Next month" }));
const back = () => fireEvent.click(screen.getByRole("button", { name: "Previous month" }));
const pass = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms); });

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-31T23:59:00+08:00"));
  net.statementReads = 0;
  net.orders = [];
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const BOARDS: [string, () => void][] = [
  ["the BD My orders board", () => render(<BdOrdersBoard onClose={() => {}} />)],
  ["the store's My orders board", () => {
    render(<OrderStatusPage onClose={() => {}} />);
    for (const d of ORDER_STATUS_PIN) fireEvent.click(screen.getByTestId(`os-pin-${d}`));
    act(() => { vi.advanceTimersByTime(1_000); });
  }],
];

describe.each(BOARDS)("%s", (_name, open) => {
  it("moves on to January by itself when the year turns", async () => {
    open();
    expect(monthShown()).toBe("December 2026");
    await pass(120_000);
    expect(monthShown()).toBe("January 2027");
  });

  it("moves on when a tablet that slept through midnight is looked at again", () => {
    open();
    vi.setSystemTime(new Date("2027-01-01T09:00:00+08:00"));
    act(() => { window.dispatchEvent(new Event("focus")); });
    expect(monthShown()).toBe("January 2027");
  });

  it("keeps another month that was picked", async () => {
    open();
    back();
    await pass(120_000);
    expect(monthShown()).toBe("November 2026");
  });

  it("does not skip February from the 31st", () => {
    vi.setSystemTime(new Date("2027-01-31T10:00:00+08:00"));
    open();
    next();
    expect(monthShown()).toBe("February 2027");
    next();
    expect(monthShown()).toBe("March 2027");
    back();
    expect(monthShown()).toBe("February 2027");
  });

  it("puts an order of 00:30 on the 1st, Malaysia time, in the new month", () => {
    vi.setSystemTime(new Date("2027-01-01T09:00:00+08:00"));
    net.orders = [order(1201, "2026-12-31T16:30:00Z"), order(1202, "2026-12-31T15:30:00Z")];
    open();
    expect(screen.getByText(/1201/)).toBeInTheDocument();
    expect(screen.queryByText(/1202/)).toBeNull();
  });
});

it("the calendar's Today button opens the new month after midnight", async () => {
  const onMonth = vi.fn();
  render(<BarCalendar month="2026-12" onMonthChange={onMonth} items={[]} onItemClick={() => {}} label="Projects" />);
  await pass(120_000);
  expect(screen.getByText("31").className).not.toContain("rounded-full");
  fireEvent.click(screen.getByRole("button", { name: "Today" }));
  expect(onMonth).toHaveBeenCalledWith("2027-01");
});

it("the store's Commission page reads its statement again on the new day", async () => {
  render(
    <QueryClientProvider client={new QueryClient()}>
      <CommissionPage onClose={() => {}} />
    </QueryClientProvider>,
  );
  await pass(10);
  expect(screen.getByText(/Orders · Dec/)).toBeInTheDocument();
  expect(net.statementReads).toBe(1);
  await pass(60_000);
  await pass(10_000);
  expect(net.statementReads).toBe(2);
  expect(screen.getByText(/Orders · Jan/)).toBeInTheDocument();
});
