import "@/test/today2026";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { beforeEach, describe, expect, it, vi } from "vitest";
import SupplierBills, { billSaveGap, lineAmount } from "./SupplierBills";
import PaymentVouchers, { voucherSaveGap, voucherTotal } from "./PaymentVouchers";
import ApOutstanding from "./ApOutstanding";
import { money, priceDiffWord, refusal, word, VOUCHER_STATUS_WORD } from "./payables-words";

/* Every read and write goes through apiFetch; the mock answers by URL, and
   records the writes so a test can read the exact payload the page sent.
   Names are invented. */
const api = vi.hoisted(() => ({
  routes: {} as Record<string, unknown>,
  calls: [] as Array<{ url: string; method: string; body: unknown }>,
  fail: new Set<string>(),
}));
vi.mock("@/lib/api", () => ({
  apiFetch: vi.fn(async (url: string, init?: { method?: string; body?: string }) => {
    const method = init?.method ?? "GET";
    api.calls.push({ url, method, body: init?.body ? JSON.parse(init.body) : undefined });
    const path = url.replace(/\?.*$/, "");
    if (api.fail.has(path)) throw Object.assign(new Error("boom"), { status: 500, body: {} });
    if (method !== "GET") return { id: "33333333-3333-4333-8333-333333333333" };
    if (!(path in api.routes)) throw new Error(`unexpected read ${url}`);
    return api.routes[path];
  }),
  ApiError: class ApiError extends Error {},
}));
vi.mock("@/lib/supabase", () => ({ supabase: { storage: { from: vi.fn() } } }));
vi.mock("@/pages/operation/components/GlobalTopBar", () => ({ TopBarIcons: () => null }));
vi.mock("@/lib/auth", () => ({
  useAuth: (sel: (s: unknown) => unknown) => sel({ user: { id: "u1" }, role: "finance" }),
}));
vi.mock("sonner", () => ({ toast: { error: vi.fn(), success: vi.fn() } }));

const B = "/api/finance/payables";
const SUP = "11111111-1111-4111-8111-111111111111";
const LANDLORD = "44444444-4444-4444-8444-444444444444";
const GRN = "55555555-5555-4555-8555-555555555555";
const POL1 = "66666666-6666-4666-8666-666666666661";
const POL2 = "66666666-6666-4666-8666-666666666662";
const BILL1 = "77777777-7777-4777-8777-777777777771";
const BILL2 = "77777777-7777-4777-8777-777777777772";
const PV = "88888888-8888-4888-8888-888888888888";

const suppliers = { rows: [
  { id: SUP, name: "Lumen Sofa Works", kind: "supplier" },
  { id: LANDLORD, name: "Bayview Properties", kind: "other_creditor" },
] };
// 0636: Finance's own bank details — the supplier has one, the landlord none.
const supplierFinance = { rows: [
  { supplier_id: SUP, name: "Lumen Sofa Works", kind: "supplier", tax_no: null, registration_no: null,
    bank_name: "Maybank", bank_account_no: "514012345678", bank_account_holder: "Lumen Sofa Works Sdn Bhd",
    updated_at: "2026-10-03T03:15:00Z", updated_by_name: "Chew" },
  { supplier_id: LANDLORD, name: "Bayview Properties", kind: "other_creditor", tax_no: null, registration_no: null,
    bank_name: null, bank_account_no: null, bank_account_holder: null, updated_at: null, updated_by_name: null },
] };
const accounts = { rows: [
  { code: "1110", name: "Cash in hand", kind: "ASSET", parent_code: "1100", is_control: false, control_for: null,
    for_bill_line: false, for_voucher_line: false, for_ap: false, for_pay_from: true },
  { code: "1120", name: "Bank", kind: "ASSET", parent_code: "1100", is_control: false, control_for: null,
    for_bill_line: false, for_voucher_line: false, for_ap: false, for_pay_from: true },
  { code: "2110", name: "Trade payables", kind: "LIABILITY", parent_code: "2100", is_control: true, control_for: "AP",
    for_bill_line: false, for_voucher_line: false, for_ap: true, for_pay_from: false },
  { code: "5100", name: "Cost of goods sold", kind: "EXPENSE", parent_code: "5000", is_control: false, control_for: null,
    for_bill_line: true, for_voucher_line: true, for_ap: false, for_pay_from: false },
  { code: "6500", name: "Bank charges", kind: "EXPENSE", parent_code: "6000", is_control: false, control_for: null,
    for_bill_line: true, for_voucher_line: true, for_ap: false, for_pay_from: false },
] };
// The one money-account list (0512) — what Paid from and Received into offer.
const MONEY = "/api/finance/ledger/money-accounts";
const moneyAccounts = [
  { code: "1110", name: "Cash in hand", money_kind: "CASH", is_active: true },
  { code: "1120", name: "Bank", money_kind: "BANK", is_active: true },
  { code: "1121", name: "Public Bank", money_kind: "BANK", is_active: true },
  { code: "1123", name: "Hong Leong", money_kind: "BANK", is_active: false },
  { code: "1131", name: "GHL", money_kind: "HOLDING", is_active: true },
];

// 0540: the department list every line picker reads.
const OUTLET = "99999999-9999-4999-8999-999999999991";
const departments = { rows: [
  { department_type: "SHOWROOM", department_id: OUTLET, name: "Bangsar showroom" },
  { department_type: "SUBSCRIPTION", department_id: null, name: "Subscription" },
  { department_type: "OFFICE", department_id: null, name: "Office" },
] };
async function pickDept(label: string, value: string) {
  await screen.findAllByRole("option", { name: "Office" });
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

function billRow(over: Record<string, unknown>) {
  return {
    id: BILL1, bill_no: "BILL-4XK2", status: "confirmed", supplier_id: SUP, supplier_name: "Lumen Sofa Works",
    supplier_kind: "supplier", supplier_invoice_no: "LSW-901", bill_date: "2026-09-10", due_date: null,
    po_id: "PO-3001", grn_nos: "GRN-A1", ap_account_code: "2110", total_amount: "1025.00", paid_total: "0.00",
    unpaid: "1025.00", price_flags: 1, file_count: 2, created_at: "2026-09-10T01:00:00Z", ...over,
  };
}

function voucherDoc(over: {
  status: string; can: Record<string, boolean>; you_prepared?: boolean; advance?: unknown; advance_amount?: string;
}) {
  return {
    voucher: {
      id: PV, voucher_no: "PV-9M3Q", status: over.status, purpose: "SUPPLIER_BILLS", supplier_id: SUP,
      supplier_name: "Lumen Sofa Works", supplier_kind: "supplier", payee_name: "Lumen Sofa Works",
      voucher_date: "2026-09-11", amount: "1225.00", advance_amount: over.advance_amount ?? "0.00",
      ap_account_code: "2110", ap_account_name: "Trade payables", pay_method: "BANK_TRANSFER", pay_reference: "TRX-1",
      pay_from_account_code: "1120", pay_from_name: "Bank", narration: null, created_at: "2026-09-11T01:00:00Z",
      created_by_name: "Aina", prepared_at: "2026-09-11T02:00:00Z", prepared_by_name: "Aina",
      checked_at: over.status === "checked" ? "2026-09-11T03:00:00Z" : null,
      checked_by_name: over.status === "checked" ? "Boon" : null,
      approved_at: null, approved_by_name: null, rejected_at: null, rejected_by_name: null, reject_reason: null,
      cancelled_at: null, cancelled_by_name: null, cancel_reason: null, entry_no: null, reversal_entry_no: null,
    },
    lines: [],
    allocations: [
      { bill_id: BILL1, bill_no: "BILL-4XK2", supplier_invoice_no: "LSW-901", bill_date: "2026-09-10", due_date: null,
        bill_total: "1025.00", ap_account_code: "2110", amount_applied: "1025.00" },
      { bill_id: BILL2, bill_no: "BILL-8PZ7", supplier_invoice_no: "LSW-902", bill_date: "2026-09-10", due_date: null,
        bill_total: "200.00", ap_account_code: "2110", amount_applied: "200.00" },
    ],
    files: [], events: [{ action: "prepared", note: null, at: "2026-09-11T02:00:00Z", actor_name: "Aina" }],
    advance: over.advance ?? null,
    go_live_on: "2026-09-10", you_prepared: over.you_prepared ?? false,
    can: { edit: false, prepare: false, check: false, approve: false, reject: false, cancel: false, add_file: true,
      apply_advance: false, take_advance_off: false, money_back: false, cancel_money_back: false, ...over.can },
  };
}

beforeEach(() => {
  api.calls.length = 0;
  api.fail.clear();
  api.routes = {
    [`${B}/suppliers`]: suppliers,
    [`${B}/supplier-finance`]: supplierFinance,
    [`${B}/accounts`]: accounts,
    [MONEY]: moneyAccounts,
    // AutoCount-shaped roles: the form names the usual accounts from these.
    "/api/finance/ledger/accounts": {
      go_live_on: "2026-09-01",
      accounts: [
        { code: "400-0000", name: "TRADE CREDITORS", kind: "LIABILITY", parent_code: null, is_control: true, control_for: "AP", is_active: true, is_header: false, sort_order: 0 },
        { code: "405-0000", name: "OTHER CREDITORS", kind: "LIABILITY", parent_code: null, is_control: true, control_for: "AP", is_active: true, is_header: false, sort_order: 0 },
        { code: "610-0000", name: "PURCHASES", kind: "EXPENSE", parent_code: null, is_control: false, control_for: null, is_active: true, is_header: false, sort_order: 0 },
      ],
      roles: { TRADE_PAYABLE: "400-0000", OTHER_PAYABLE: "405-0000", COST_OF_GOODS_SOLD: "610-0000" },
    },
    ["/api/finance/ledger/departments"]: departments,
    [`${B}/bills`]: { rows: [billRow({}), billRow({ id: BILL2, bill_no: null, status: "draft", unpaid: null,
      supplier_invoice_no: "LSW-902", total_amount: "200.00", price_flags: 0, file_count: 0 })] },
    [`${B}/bills/grn-candidates`]: { rows: [{ receipt_id: GRN, grn_no: "GRN-A1", po_id: "PO-3001", supplier_id: SUP,
      supplier_name: "Lumen Sofa Works", received_on: "2026-09-10", posted_at: null, open_lines: 2, open_qty: "3",
      open_value_at_po_cost: "1020.00" }] },
    [`${B}/bills/grn-lines/${GRN}`]: { rows: [
      { receipt_id: GRN, grn_no: "GRN-A1", po_id: "PO-3001", supplier_id: SUP, supplier_name: "Lumen Sofa Works",
        po_line_id: POL1, sku: "SOFA-3S", received_qty: "1", billed_qty: "0", open_qty: "1", po_unit_cost: "520.00",
        commercial_treatment: null, department_type: "SHOWROOM", department_id: OUTLET,
        channels: [{ department_type: "SHOWROOM", department_id: OUTLET, qty: 1 }] },
      { receipt_id: GRN, grn_no: "GRN-A1", po_id: "PO-3001", supplier_id: SUP, supplier_name: "Lumen Sofa Works",
        po_line_id: POL2, sku: "STOOL-1", received_qty: "2", billed_qty: "0", open_qty: "2", po_unit_cost: "250.00",
        commercial_treatment: null, department_type: null, department_id: null,
        channels: [{ department_type: "SHOWROOM", department_id: OUTLET, qty: 1 }, { department_type: "STOCK", department_id: null, qty: 1 }] },
    ] },
    [`${B}/bill-outstanding`]: { rows: [
      { bill_id: BILL1, bill_no: "BILL-4XK2", supplier_id: SUP, supplier_name: "Lumen Sofa Works",
        supplier_invoice_no: "LSW-901", bill_date: "2026-09-10", due_date: null, po_id: "PO-3001",
        total_amount: "1025.00", paid_total: "0.00", balance_owing: "1025.00", go_live_on: "2026-09-10",
        ap_account_code: "2110", allocated_total: "0.00", unallocated: "1025.00", supplier_kind: "supplier" },
      { bill_id: BILL2, bill_no: "BILL-8PZ7", supplier_id: SUP, supplier_name: "Lumen Sofa Works",
        supplier_invoice_no: "LSW-902", bill_date: "2026-09-10", due_date: null, po_id: null,
        total_amount: "200.00", paid_total: "0.00", balance_owing: "200.00", go_live_on: "2026-09-10",
        ap_account_code: "2110", allocated_total: "0.00", unallocated: "200.00", supplier_kind: "supplier" },
    ] },
    [`${B}/outstanding`]: { rows: [
      { supplier_id: SUP, supplier_name: "Lumen Sofa Works", bills_confirmed: 2, billed_total: "1225.00",
        allocated_total: "1025.00", paid_total: "0.00", balance_owing: "1225.00", uncommitted: "200.00",
        oldest_confirmed_bill_date: "2026-09-10", go_live_on: "2026-09-10", supplier_kind: "supplier",
        open_bills: 2, oldest_unpaid_bill_date: "2026-09-10", advance_open: "300.00", net_owing: "925.00" },
    ] },
    [`${B}/advances`]: { rows: [
      { voucher_id: PV, voucher_no: "PV-9M3Q", supplier_id: SUP, supplier_name: "Lumen Sofa Works",
        supplier_kind: "supplier", voucher_date: "2026-09-11", ap_account_code: "2110", advance_amount: "500.00",
        applied_total: "200.00", money_back_total: "0.00", advance_open: "300.00" },
    ] },
    [`${B}/vouchers`]: { rows: [] },
    // 0681: no supplier debit note unless a test adds one.
    [`${B}/debit-notes`]: { rows: [] },
    [`${B}/opening-bill-outstanding`]: { rows: [] },
  };
  localStorage.clear();
});

// 0681: a confirmed supplier debit note, RM 100.00 of it already on a voucher.
const DN = "abababab-abab-4bab-8bab-abababababab";
const debitNoteRow = {
  id: DN, note_no: "PDN-20261005-3381", status: "confirmed", supplier_id: SUP, supplier_name: "Lumen Sofa Works",
  supplier_kind: "supplier", supplier_note_no: "LSW-DN-4", note_date: "2026-10-05", due_date: "2026-11-04",
  ap_account_code: "2110", total_amount: "180.00", paid_total: "0.00", held_total: "100.00", debit_open: "180.00",
  file_count: 0, created_at: "2026-10-05T02:00:00Z",
};

function show(at: string) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={[at]}>
        <Routes>
          <Route path="/finance/bills/*" element={<SupplierBills />} />
          <Route path="/finance/payment-vouchers/*" element={<PaymentVouchers />} />
          <Route path="/finance/ap-outstanding" element={<ApOutstanding />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

const writes = () => api.calls.filter((c) => c.method !== "GET");

describe("Bills register", () => {
  it("lists bills in words, with the unpaid total in the footer", async () => {
    show("/finance/bills");
    await screen.findByText("BILL-4XK2");
    expect(screen.getByText("Draft, no number yet")).toBeInTheDocument();
    // Chew 2026-10-14's seven plus the supplier's invoice no, as Houzs's AP list shows its Ref (Weisiang 1 Nov 2026).
    const heads = () => [...document.querySelectorAll<HTMLElement>("thead th")].map((th) => th.title).filter(Boolean);
    expect(heads()).toEqual(["Bill No", "Bill Date", "Supplier", "Supplier Invoice", "Due Date", "Status", "Total", "Unpaid"]);
    expect(screen.queryByText("1 line differs from PO")).not.toBeInTheDocument();
    (fireEvent.click(screen.getByRole("button", { name: "Page tools" })), fireEvent.click(screen.getByRole("menuitem", { name: "Columns" })));
    for (const held of ["Creditor Type", "GRN", "Files"]) {
      expect(screen.getByRole("checkbox", { name: held })).not.toBeChecked();
    }
    fireEvent.click(screen.getByRole("checkbox", { name: "Price Check" }));
    expect(screen.getByText("1 line differs from PO")).toBeInTheDocument();
    expect(screen.getByText("Not confirmed")).toBeInTheDocument();
    expect(screen.queryByText("confirmed")).not.toBeInTheDocument();
    expect(screen.getByTestId("bills-summary")).toHaveTextContent("2 bills · RM 1,025.00 unpaid");
    expect(screen.getByTestId("new-bill")).toHaveTextContent("+ New Bill");
  });

  /* Chew 2026-10-05: the menu is the one way between Bills, Payment Vouchers
     and Unpaid by Supplier, so no page repeats it with a switch of its own. */
  it.each([
    ["/finance/bills", () => screen.findByText("BILL-4XK2")],
    // The toolbar that held the switch, drawn with its New button.
    ["/finance/payment-vouchers", () => screen.findByTestId("new-voucher")],
    ["/finance/ap-outstanding", () => screen.findByText("Lumen Sofa Works")],
  ] as const)("%s carries no switch to the other payables pages", async (at, loaded) => {
      show(at);
      await loaded();
      expect(screen.queryByTestId("payables-switch")).not.toBeInTheDocument();
      expect(screen.queryByRole("navigation", { name: "Payables" })).not.toBeInTheDocument();
      const elsewhere = ["/finance/bills", "/finance/payment-vouchers", "/finance/ap-outstanding"].filter((p) => p !== at);
      for (const href of elsewhere) expect(document.querySelector(`a[href="${href}"]`)).toBeNull();
    });

  it("says a failed read failed — never an empty register", async () => {
    api.fail.add(`${B}/bills`);
    show("/finance/bills");
    expect(await screen.findByRole("alert")).toHaveTextContent("Bills could not be loaded");
  });
});

/* 0691 (Chew 2026-10-12, 「A 可以」): a creditor reads with its code first. */
describe("Creditor codes in the pickers (0691)", () => {
  beforeEach(() => {
    api.routes[`${B}/suppliers`] = { rows: [
      { id: SUP, name: "Lumen Sofa Works", kind: "supplier", code: "400-L001" },
      { id: LANDLORD, name: "Bayview Properties", kind: "other_creditor", code: "405-B001" },
    ] };
  });

  it("the bill form's supplier picker reads the code first", async () => {
    show("/finance/bills/new");
    expect(await screen.findByRole("option", { name: "400-L001 Lumen Sofa Works" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "405-B001 Bayview Properties" })).toBeInTheDocument();
  });

  it("the payment voucher's supplier picker reads the code first", async () => {
    show("/finance/payment-vouchers/new");
    expect(await screen.findByRole("option", { name: "400-L001 Lumen Sofa Works · Supplier" })).toBeInTheDocument();
  });
});

describe("Payment vouchers batch", () => {
  const row = (id: string, voucher_no: string | null, status: string, voucher_date: string) => ({
    id, voucher_no, status, purpose: "DIRECT", supplier_id: SUP, supplier_name: "Lumen Sofa Works", payee_name: `Payee ${id}`,
    voucher_date, amount: "100.00", pay_method: "BANK_TRANSFER", pay_reference: null, pay_from_account_code: "1120",
    pay_from_name: "Bank", bill_nos: null, line_count: 0, prepared_by_name: null, checked_by_name: null,
    approved_by_name: null, file_count: 0, created_at: "2026-09-11T01:00:00Z", advance_amount: "0.00", advance_open: null,
  });
  const tickAll = async () => {
    fireEvent.click(await screen.findByRole("checkbox", { name: "Select all rows" }));
    return screen.findByTestId("voucher-batch-bar");
  };

  it("approves oldest first, carries on past a refusal, and names the voucher that failed", async () => {
    api.routes[`${B}/vouchers`] = { rows: [row("b", "PV-B", "checked", "2026-09-12"), row("a", "PV-A", "checked", "2026-09-10"), row("c", "PV-C", "checked", "2026-09-14")] };
    api.fail.add(`${B}/vouchers/a/approve`);
    show("/finance/payment-vouchers");
    await screen.findByRole("link", { name: "PV-B" });
    const bar = await tickAll();
    fireEvent.click(within(bar).getByRole("button", { name: "Approve 3" }));
    expect(writes()).toEqual([]);
    expect(await screen.findByText(/Together/)).toHaveTextContent("Together RM 300.00");
    fireEvent.click(screen.getAllByRole("button", { name: "Approve" }).at(-1)!);
    const result = await screen.findByTestId("voucher-batch-result");
    expect(result).toHaveTextContent("2 of 3 approved");
    expect(result).toHaveTextContent("PV-A: boom");
    expect(writes().map((c) => c.url)).toEqual([`${B}/vouchers/a/approve`, `${B}/vouchers/b/approve`, `${B}/vouchers/c/approve`]);
  });

  it("each button counts only the vouchers at its own step, and Prepare asks nothing", async () => {
    api.routes[`${B}/vouchers`] = { rows: [row("d", null, "draft", "2026-09-10"), row("p", null, "prepared", "2026-09-11"), row("x", "PV-X", "approved", "2026-09-12")] };
    show("/finance/payment-vouchers");
    await screen.findByRole("link", { name: "PV-X" });
    const bar = await tickAll();
    expect(within(bar).getByRole("button", { name: "Check 1" })).toBeInTheDocument();
    expect(within(bar).queryByRole("button", { name: /^Approve/ })).toBeNull();
    fireEvent.click(within(bar).getByRole("button", { name: "Prepare 1" }));
    expect(await screen.findByTestId("voucher-batch-result")).toHaveTextContent("1 of 1 prepared");
    expect(writes().map((c) => c.url)).toEqual([`${B}/vouchers/d/prepare`]);
  });
});

describe("Payment vouchers register", () => {
  it("the Houzs status tabs narrow the list", async () => {
    api.routes[`${B}/vouchers`] = { rows: [{ id: PV, voucher_no: "PV-9M3Q", status: "approved", purpose: "SUPPLIER_BILLS",
      supplier_id: SUP, supplier_name: "Lumen Sofa Works", payee_name: "Lumen Sofa Works", voucher_date: "2026-09-11",
      amount: "1225.00", pay_method: "BANK_TRANSFER", pay_reference: null, pay_from_account_code: "1120",
      pay_from_name: "Bank", bill_nos: "BILL-4XK2", line_count: 0, prepared_by_name: "Aina", checked_by_name: "Boon",
      approved_by_name: "Dina", file_count: 0, created_at: "2026-09-11T01:00:00Z", advance_amount: "0.00",
      advance_open: null }] };
    show("/finance/payment-vouchers");
    await screen.findByRole("link", { name: "PV-9M3Q" });
    fireEvent.mouseDown(screen.getByRole("tab", { name: "Cancelled" }));
    fireEvent.click(screen.getByRole("tab", { name: "Cancelled" }));
    expect(await screen.findByTestId("vouchers-summary")).toHaveTextContent(/^0 vouchers/);
    expect(screen.queryByRole("link", { name: "PV-9M3Q" })).not.toBeInTheDocument();
  });

  it("the voucher number is a blue link, not plain text", async () => {
    api.routes[`${B}/vouchers`] = { rows: [{ id: PV, voucher_no: "PV-9M3Q", status: "approved", purpose: "SUPPLIER_BILLS",
      supplier_id: SUP, supplier_name: "Lumen Sofa Works", payee_name: "Lumen Sofa Works", voucher_date: "2026-09-11",
      amount: "1225.00", pay_method: "BANK_TRANSFER", pay_reference: null, pay_from_account_code: "1120",
      pay_from_name: "Bank", bill_nos: "BILL-4XK2", line_count: 0, prepared_by_name: "Aina", checked_by_name: "Boon",
      approved_by_name: "Dina", file_count: 0, created_at: "2026-09-11T01:00:00Z", advance_amount: "0.00",
      advance_open: null }] };
    show("/finance/payment-vouchers");
    expect(await screen.findByRole("link", { name: "PV-9M3Q" })).toHaveClass("text-kit-blue-11");
  });

  /* Chew 2026-10-14 (「A」): eight columns fit a 1440 screen with the menu open; the rest wait in Columns. */
  it("shows eight columns at first; the rest wait in Columns", async () => {
    show("/finance/payment-vouchers");
    await screen.findByTestId("new-voucher");
    const heads = () => [...document.querySelectorAll<HTMLElement>("thead th")].map((th) => th.title).filter(Boolean);
    await waitFor(() => expect(heads()).toEqual(["Voucher No", "Voucher Date", "Payee", "Purpose", "Code", "Paid From", "Status", "Amount"]));
    (fireEvent.click(screen.getByRole("button", { name: "Page tools" })), fireEvent.click(screen.getByRole("menuitem", { name: "Columns" })));
    for (const held of ["Supplier", "Bills and Debit Notes Paid", "Method", "Advance", "Prepared By", "Checked By", "Approved By", "Files"]) {
      expect(screen.getByRole("checkbox", { name: held })).not.toBeChecked();
    }
  });

  it("the account paid from shows its code and its name in two cells (Finance look, 2026-10-13)", async () => {
    api.routes[`${B}/vouchers`] = { rows: [{ id: PV, voucher_no: "PV-9M3Q", status: "approved", purpose: "SUPPLIER_BILLS",
      supplier_id: SUP, supplier_name: "Lumen Sofa Works", payee_name: "Lumen Sofa Works", voucher_date: "2026-09-11",
      amount: "1225.00", pay_method: "BANK_TRANSFER", pay_reference: null, pay_from_account_code: "1120",
      pay_from_name: "Bank", bill_nos: "BILL-4XK2", line_count: 0, prepared_by_name: "Aina", checked_by_name: "Boon",
      approved_by_name: "Dina", file_count: 0, created_at: "2026-09-11T01:00:00Z", advance_amount: "0.00",
      advance_open: null }] };
    show("/finance/payment-vouchers");
    const link = await screen.findByRole("link", { name: "PV-9M3Q" });
    const voucher = link.closest("tr")!;
    expect(within(voucher).getByRole("cell", { name: "1120" })).toBeInTheDocument();
    expect(within(voucher).getByRole("cell", { name: "Bank" })).toBeInTheDocument();
    expect(within(voucher).queryByText("1120 Bank")).not.toBeInTheDocument();
  });

  it("sorts Advance by the amount, with No advance last either way", async () => {
    const pv = (id: string, voucher_no: string, advance_amount: string, advance_open: string | null) => ({
      id, voucher_no, status: "approved", purpose: "SUPPLIER_BILLS", supplier_id: SUP, supplier_name: "Lumen Sofa Works",
      payee_name: "Lumen Sofa Works", voucher_date: "2026-09-11", amount: "1225.00", pay_method: "BANK_TRANSFER",
      pay_reference: null, pay_from_account_code: "1120", pay_from_name: "Bank", bill_nos: null, line_count: 0,
      prepared_by_name: null, checked_by_name: null, approved_by_name: null, file_count: 0,
      created_at: "2026-09-11T01:00:00Z", advance_amount, advance_open });
    // As text these sort "No advance", "RM 500.00 · …", "RM 90.00".
    api.routes[`${B}/vouchers`] = { rows: [
      pv(`${PV.slice(0, -1)}1`, "PV-NONE", "0.00", null),
      pv(`${PV.slice(0, -1)}2`, "PV-FIVE", "500.00", "200.00"),
      pv(`${PV.slice(0, -1)}3`, "PV-NINE", "90.00", null),
    ] };
    show("/finance/payment-vouchers");
    await screen.findByRole("link", { name: "PV-NINE" });
    const order = () => screen.getAllByRole("link").map((l) => l.textContent).filter((t) => t?.startsWith("PV-"));
    // Advance waits in Columns at first (Chew 2026-10-14).
    expect(screen.queryByRole("button", { name: /^Advance/ })).not.toBeInTheDocument();
    (fireEvent.click(screen.getByRole("button", { name: "Page tools" })), fireEvent.click(screen.getByRole("menuitem", { name: "Columns" })));
    fireEvent.click(screen.getByRole("checkbox", { name: "Advance" }));
    const sortAdvance = () => fireEvent.click(screen.getAllByRole("button", { name: /^Advance/ })[0]!);

    sortAdvance();
    expect(order()).toEqual(["PV-NINE", "PV-FIVE", "PV-NONE"]);
    sortAdvance();
    expect(order()).toEqual(["PV-FIVE", "PV-NINE", "PV-NONE"]);
  });

  /* 0666 (Chew 2026-10-09): a dealer's commission draft waits for Finance to pick the bank. */
  it("a draft the system raised says its bank is not chosen yet", async () => {
    api.routes[`${B}/vouchers`] = { rows: [{ id: PV, voucher_no: null, status: "draft", purpose: "DIRECT",
      supplier_id: null, supplier_name: null, payee_name: "Ace Furniture", voucher_date: "2026-10-15",
      amount: "337.50", pay_method: "BANK_TRANSFER", pay_reference: null, pay_from_account_code: null,
      pay_from_name: null, bill_nos: null, line_count: 1, prepared_by_name: null, checked_by_name: null,
      approved_by_name: null, file_count: 0, created_at: "2026-10-01T01:00:00Z", advance_amount: "0.00",
      advance_open: null }] };
    show("/finance/payment-vouchers");
    expect(await screen.findByText("Not chosen yet")).toBeInTheDocument();
    expect(screen.queryByText(/null/)).not.toBeInTheDocument();
  });
});

describe("Bill form — Convert GRN to bill", () => {
  it("fills the lines from the GRN at the PO price, flags a changed price, and saves the GRN link", async () => {
    show("/finance/bills/new");
    fireEvent.click(await screen.findByTestId("convert-grn"));
    fireEvent.click(await screen.findByRole("button", { name: "Use this GRN" }));

    await waitFor(() => expect(screen.getByLabelText("Line 1 qty")).toHaveValue("1"));
    // The usual accounts are named from the chart's roles, never a number the page knows;
    // a goods line's usual account is its item group's (0659), which differs line by line.
    await waitFor(() => expect(screen.getByLabelText("Line 1 account").querySelector("option")).toHaveTextContent("The item group's account (usual)"));
    expect(screen.getByLabelText("Payables account").querySelector("option")).toHaveTextContent("400-0000 TRADE CREDITORS (usual)");
    expect(screen.getByLabelText("Line 1 unit price")).toHaveValue("520.00");
    expect(screen.getByLabelText("Line 2 qty")).toHaveValue("2");
    expect(screen.getByTestId("line-1-price-check")).toHaveTextContent("Same as PO price");
    // The supplier came across with the GRN.
    expect(screen.getByLabelText("Supplier")).toHaveValue(SUP);

    // The supplier's invoice says 525 — flagged, not blocked.
    fireEvent.change(screen.getByLabelText("Line 1 unit price"), { target: { value: "525" } });
    expect(screen.getByTestId("line-1-price-check")).toHaveTextContent("RM 5.00 above PO price");
    expect(screen.getByTestId("bill-form-total")).toHaveTextContent("RM 1,025.00");

    fireEvent.change(screen.getByLabelText("Supplier invoice No"), { target: { value: "LSW-901" } });
    // 0683 (Chew ruling 2): a goods line's channel comes from its orders, shown, never picked.
    expect(screen.queryByLabelText("Line 1 department")).not.toBeInTheDocument();
    await waitFor(() => expect(screen.getByTestId("line-1-channel")).toHaveTextContent("Bangsar showroom"));
    // Line 2 was bought for a showroom order and for stock: split when saved.
    expect(screen.getByTestId("line-2-channel")).toHaveTextContent("Bangsar showroom: 1");
    expect(screen.getByTestId("line-2-channel")).toHaveTextContent("Not yet in a channel: 1");
    expect(screen.getByTestId("line-2-channel")).toHaveTextContent("Split when saved");
    fireEvent.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() => expect(writes()).toHaveLength(1));
    const w = writes()[0]!;
    expect(w).toMatchObject({ url: `${B}/bills`, method: "POST" });
    expect(w.body).toMatchObject({
      supplierId: SUP,
      supplierInvoiceNo: "LSW-901",
      lines: [
        { warehouseReceiptId: GRN, poLineId: POL1, qty: 1, unitPrice: 525, departmentType: null, departmentId: null },
        { warehouseReceiptId: GRN, poLineId: POL2, qty: 2, unitPrice: 250, departmentType: null, departmentId: null },
      ],
    });
    // The database computes a GRN line's amount; the page never sends one.
    for (const l of (w.body as { lines: Array<Record<string, unknown>> }).lines) expect(l).not.toHaveProperty("amount");
  });

  it("fills the due date from the supplier's terms, then the PO's, and keeps a typed one (0530)", async () => {
    api.routes[`${B}/suppliers`] = { rows: [
      { id: SUP, name: "Lumen Sofa Works", kind: "supplier", terms_days: 30 },
    ] };
    const grn = api.routes[`${B}/bills/grn-candidates`] as { rows: Array<Record<string, unknown>> };
    api.routes[`${B}/bills/grn-candidates`] = { rows: grn.rows.map((r) => ({ ...r, po_terms_days: 14 })) };
    show("/finance/bills/new");
    await screen.findByRole("option", { name: "Lumen Sofa Works" });
    fireEvent.change(screen.getByLabelText("Supplier"), { target: { value: SUP } });
    fireEvent.change(screen.getByLabelText("Bill date"), { target: { value: "2026-09-10" } });
    await waitFor(() => expect(screen.getByLabelText("Due date")).toHaveValue("2026-10-10"));
    expect(screen.getByTestId("due-from-terms")).toHaveTextContent("from the supplier's terms");

    fireEvent.click(screen.getByTestId("convert-grn"));
    fireEvent.click(await screen.findByRole("button", { name: "Use this GRN" }));
    await waitFor(() => expect(screen.getByLabelText("Due date")).toHaveValue("2026-09-24"));
    expect(screen.getByTestId("due-from-terms")).toHaveTextContent("from the PO's terms");

    fireEvent.change(screen.getByLabelText("Due date"), { target: { value: "2026-09-30" } });
    fireEvent.change(screen.getByLabelText("Bill date"), { target: { value: "2026-09-11" } });
    expect(screen.getByLabelText("Due date")).toHaveValue("2026-09-30");
    expect(screen.queryByTestId("due-from-terms")).toBeNull();
  });

  it("a disabled Save names the first thing still missing, top to bottom", async () => {
    show("/finance/bills/new");
    await screen.findByRole("option", { name: "Lumen Sofa Works" });
    expect(screen.getByRole("button", { name: "Save: pick the supplier" })).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Supplier"), { target: { value: SUP } });
    expect(screen.getByRole("button", { name: "Save: type the supplier invoice No" })).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Supplier invoice No"), { target: { value: "LSW-901" } });
    expect(screen.getByRole("button", { name: "Save: add a line" })).toBeDisabled();

    const base = { supplierId: SUP, invoiceNo: "X", billDate: "2026-09-10", lines: [] };
    const line = { qty: "", unitPrice: "", amount: "10", departmentType: "OFFICE" as const };
    expect(billSaveGap({ ...base, billDate: "" })).toBe("Save: pick the bill date");
    expect(billSaveGap({ ...base, lines: [line, { ...line, amount: "" }] })).toBe("Save: type the amount on line 2");
    expect(billSaveGap({ ...base, lines: [{ ...line, departmentType: null }] })).toBe("Save: pick the department on line 1");
    expect(billSaveGap({ ...base, lines: [line] })).toBeNull();
  });

  it("F3 or Ctrl+S saves the bill, and does nothing while Save names a gap", async () => {
    show(`/finance/bills/new?supplier=${LANDLORD}`);
    await waitFor(() => expect(screen.getByLabelText("Supplier")).toHaveValue(LANDLORD));
    fireEvent.keyDown(window, { key: "s", ctrlKey: true });
    fireEvent.keyDown(window, { key: "F3" });
    expect(screen.getByRole("button", { name: "Save: type the supplier invoice No" })).toBeDisabled();
    expect(writes()).toHaveLength(0);

    fireEvent.change(screen.getByLabelText("Supplier invoice No"), { target: { value: "RENT-08" } });
    fireEvent.click(screen.getByRole("button", { name: "Add line" }));
    fireEvent.change(screen.getByLabelText("Line 1 account"), { target: { value: "6500" } });
    fireEvent.change(screen.getByLabelText("Line 1 amount"), { target: { value: "3000" } });
    await pickDept("Line 1 department", "OFFICE");
    fireEvent.keyDown(screen.getByLabelText("Line 1 amount"), { key: "F3" });
    await waitFor(() => expect(writes()).toHaveLength(1));
    expect(writes()[0]).toMatchObject({ url: `${B}/bills`, method: "POST" });
  });

  it("F3 or Ctrl+S never saves the bill behind an open dialog", async () => {
    show(`/finance/bills/new?supplier=${LANDLORD}`);
    await waitFor(() => expect(screen.getByLabelText("Supplier")).toHaveValue(LANDLORD));
    fireEvent.change(screen.getByLabelText("Supplier invoice No"), { target: { value: "RENT-08" } });
    fireEvent.click(screen.getByRole("button", { name: "Add line" }));
    fireEvent.change(screen.getByLabelText("Line 1 account"), { target: { value: "6500" } });
    fireEvent.change(screen.getByLabelText("Line 1 amount"), { target: { value: "3000" } });
    await pickDept("Line 1 department", "OFFICE");

    fireEvent.click(screen.getByRole("button", { name: "Add other creditor" }));
    await screen.findByRole("dialog");
    fireEvent.keyDown(window, { key: "s", ctrlKey: true });
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

    fireEvent.click(screen.getByTestId("convert-grn"));
    await screen.findByRole("dialog");
    fireEvent.keyDown(window, { key: "F3" });
    // A save goes out a tick later; wait for it before saying none went.
    await new Promise((r) => setTimeout(r, 50));
    expect(writes()).toHaveLength(0);
  });

  it("a line with no qty or unit price shows an empty cell, never a dash", async () => {
    api.routes[`${B}/bills/${BILL1}`] = {
      bill: { id: BILL1, bill_no: "BILL-4XK2", status: "draft", supplier_id: LANDLORD, supplier_name: "Bayview Properties",
        supplier_kind: "other_creditor", supplier_invoice_no: "RENT-08", bill_date: "2026-09-10", due_date: null, po_id: null,
        ap_account_code: "2110", ap_account_name: "Trade payables", total_amount: "3000.00", narration: null,
        cancel_reason: null, created_at: "2026-09-10T01:00:00Z", created_by_name: "Aina", confirmed_at: null,
        confirmed_by_name: null, cancelled_at: null, cancelled_by_name: null, entry_no: null, reversal_entry_no: null },
      lines: [{ line_no: 1, warehouse_receipt_id: null, po_line_id: null, grn_no: null, grn_po_id: null, sku: null,
        description: "August rent", account_code: "6500", account_name: "Bank charges", qty: null, unit_price: null,
        amount: "3000.00", po_unit_cost: null, price_diff: null, department_type: "OFFICE", department_id: null }],
      payments: [], files: [], events: [], paid_total: "0.00", allocated_total: "0.00", unpaid: null, left_to_pay: null,
      advance_open: null, go_live_on: "2026-09-10",
      can: { edit: true, confirm: false, cancel: false, add_file: false, apply_advance: false, take_advance_off: false },
    };
    show(`/finance/bills/${BILL1}`);
    const row = within(await screen.findByTestId("bill-lines")).getAllByRole("row")[1]!;
    expect(row).toHaveTextContent("August rent");
    expect(row.textContent).not.toMatch(/[—–]/);
  });

  function rentBill(over: Record<string, unknown>) {
    return {
      bill: { id: BILL1, bill_no: "BILL-4XK2", status: "confirmed", supplier_id: SUP, supplier_name: "Lumen Sofa Works",
        supplier_kind: "supplier", supplier_invoice_no: "LSW-US-77", bill_date: "2026-09-10", due_date: null, po_id: null,
        ap_account_code: "2110", ap_account_name: "Trade payables", total_amount: "5268.75", narration: null,
        cancel_reason: null, created_at: "2026-09-10T01:00:00Z", created_by_name: "Aina", confirmed_at: null,
        confirmed_by_name: null, cancelled_at: null, cancelled_by_name: null, entry_no: "JE-1", reversal_entry_no: null },
      lines: [], payments: [], files: [], events: [], paid_total: "0.00", allocated_total: "0.00", unpaid: "5268.75",
      left_to_pay: "5268.75", advance_open: null, go_live_on: "2026-09-10",
      can: { edit: false, confirm: false, cancel: false, add_file: true, apply_advance: false, take_advance_off: false },
      ...over,
    };
  }

  it("0682: records the currency a supplier invoiced in, its amount and rate; a record only", async () => {
    api.routes[`${B}/bills/${BILL1}`] = rentBill({ foreign_amount: null });
    show(`/finance/bills/${BILL1}`);
    expect(await screen.findByTestId("bill-foreign-amount")).toHaveTextContent("None");
    fireEvent.click(screen.getByTestId("record-foreign-amount"));
    const form = await screen.findByTestId("foreign-amount-form");
    expect(screen.getByRole("button", { name: "Save: type the currency" })).toBeDisabled();
    fireEvent.change(within(form).getByLabelText("Currency"), { target: { value: "usd" } });
    fireEvent.change(within(form).getByLabelText("Amount on the supplier's invoice"), { target: { value: "1250" } });
    fireEvent.change(within(form).getByLabelText(/^Rate/), { target: { value: "4.215" } });
    expect(form).toHaveTextContent("RM 5,268.75 at this rate. The bill is RM 5,268.75.");
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(writes()).toEqual([
      { url: `${B}/bills/${BILL1}/foreign-amount`, method: "PUT", body: { currency: "USD", foreignAmount: 1250, rate: 4.215 } },
    ]));
  });

  it("0682: shows what is recorded, and removes it", async () => {
    api.routes[`${B}/bills/${BILL1}`] = rentBill({
      foreign_amount: { currency: "USD", foreign_amount: "1250.00", rate: "4.215000", set_at: "2026-10-10T01:00:00Z" },
    });
    show(`/finance/bills/${BILL1}`);
    expect(await screen.findByTestId("bill-foreign-amount")).toHaveTextContent("USD 1,250.00 at 4.215 · RM 5,268.75 at this rate");
    fireEvent.click(screen.getByRole("button", { name: "Change" }));
    await screen.findByTestId("foreign-amount-form");
    fireEvent.click(screen.getByRole("button", { name: "Remove" }));
    await waitFor(() => expect(writes()).toEqual([
      { url: `${B}/bills/${BILL1}/foreign-amount`, method: "PUT", body: { currency: null } },
    ]));
  });

  it("a confirmed bill with something unpaid offers New Payment Voucher as the kit's primary button", async () => {
    api.routes[`${B}/bills/${BILL1}`] = rentBill({ foreign_amount: null });
    api.routes[`${B}/bills/${BILL1}/notes-to-follow-up`] = { rows: [] };
    show(`/finance/bills/${BILL1}`);
    const pay = await screen.findByTestId("pay-bill");
    expect(pay.tagName).toBe("BUTTON");
    expect(pay).toHaveTextContent("New Payment Voucher");
    expect(screen.queryByRole("link", { name: "New Payment Voucher" })).toBeNull();
  });

  it("0682: refuses ringgit as a foreign currency before saving", async () => {
    api.routes[`${B}/bills/${BILL1}`] = rentBill({ foreign_amount: null });
    show(`/finance/bills/${BILL1}`);
    fireEvent.click(await screen.findByTestId("record-foreign-amount"));
    const form = await screen.findByTestId("foreign-amount-form");
    fireEvent.change(within(form).getByLabelText("Currency"), { target: { value: "MYR" } });
    fireEvent.change(within(form).getByLabelText("Amount on the supplier's invoice"), { target: { value: "10" } });
    fireEvent.change(within(form).getByLabelText(/^Rate/), { target: { value: "1" } });
    expect(screen.getByRole("button", { name: "Save: a bill in ringgit has no foreign currency" })).toBeDisabled();
  });

  it("0659: a reopened draft sends a goods line nobody chose an account for back empty, and keeps a chosen one", async () => {
    api.routes[`${B}/bills/${BILL1}`] = {
      bill: { id: BILL1, bill_no: null, status: "draft", supplier_id: SUP, supplier_name: "Lumen Sofa Works",
        supplier_kind: "supplier", supplier_invoice_no: "LSW-901", bill_date: "2026-09-10", due_date: null, po_id: "PO-3001",
        ap_account_code: "2110", ap_account_name: "Trade payables", total_amount: "1020.00", narration: null,
        cancel_reason: null, created_at: "2026-09-10T01:00:00Z", created_by_name: "Aina", confirmed_at: null,
        confirmed_by_name: null, cancelled_at: null, cancelled_by_name: null, entry_no: null, reversal_entry_no: null },
      lines: [
        { line_no: 1, warehouse_receipt_id: GRN, po_line_id: POL1, grn_no: "GRN-A1", grn_po_id: "PO-3001", sku: "SOFA-1",
          description: "SOFA-1", account_code: "610-0030", account_name: "PURCHASE - SOFA", account_chosen: false, qty: "1.00",
          unit_price: "520.00", amount: "520.00", po_unit_cost: "520.00", price_diff: "0.00", department_type: "OFFICE", department_id: null },
        { line_no: 2, warehouse_receipt_id: GRN, po_line_id: POL2, grn_no: "GRN-A1", grn_po_id: "PO-3001", sku: "SOFA-2",
          description: "SOFA-2", account_code: "5100", account_name: "Cost of goods sold", account_chosen: true, qty: "2.00",
          unit_price: "250.00", amount: "500.00", po_unit_cost: "250.00", price_diff: "0.00", department_type: "OFFICE", department_id: null },
      ],
      payments: [], files: [], events: [], paid_total: "0.00", allocated_total: "0.00", unpaid: null, left_to_pay: null,
      advance_open: null, go_live_on: "2026-09-10",
      can: { edit: true, confirm: true, cancel: true, add_file: false, apply_advance: false, take_advance_off: false },
    };
    show(`/finance/bills/${BILL1}/edit`);
    await waitFor(() => expect(screen.getByLabelText("Supplier invoice No")).toHaveValue("LSW-901"));
    await waitFor(() => expect(screen.getByLabelText("Line 2 account")).toHaveValue("5100"));
    expect(screen.getByLabelText("Line 1 account")).toHaveValue("");
    expect(screen.getByLabelText("Line 1 account").querySelector("option")).toHaveTextContent("The item group's account (usual)");
    // 0683: a saved goods line shows the channel it went to; nobody picks it.
    expect(screen.getByTestId("line-1-channel")).toHaveTextContent("Office");
    expect(screen.queryByLabelText("Line 1 department")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(writes()).toHaveLength(1));
    expect(writes()[0]!.body).toMatchObject({
      lines: [{ poLineId: POL1, accountCode: null }, { poLineId: POL2, accountCode: "5100" }],
    });
  });

  it("leaves the due date empty when no terms are set (0530)", async () => {
    show("/finance/bills/new");
    await screen.findByRole("option", { name: "Lumen Sofa Works" });
    fireEvent.change(screen.getByLabelText("Supplier"), { target: { value: SUP } });
    expect(screen.getByLabelText("Due date")).toHaveValue("");
  });

  it("a typed line for an other creditor sends the account and the amount", async () => {
    show(`/finance/bills/new?supplier=${LANDLORD}`);
    await waitFor(() => expect(screen.getByLabelText("Supplier")).toHaveValue(LANDLORD));
    await waitFor(() => expect(screen.getByLabelText("Payables account").querySelector("option")).toHaveTextContent("405-0000 OTHER CREDITORS (usual)"));
    fireEvent.click(screen.getByRole("button", { name: "Add line" }));
    fireEvent.change(screen.getByLabelText("Line 1 description"), { target: { value: "August rent" } });
    fireEvent.change(screen.getByLabelText("Line 1 account"), { target: { value: "6500" } });
    fireEvent.change(screen.getByLabelText("Line 1 amount"), { target: { value: "3000" } });
    fireEvent.change(screen.getByLabelText("Supplier invoice No"), { target: { value: "RENT-08" } });
    fireEvent.change(screen.getByLabelText("Bill date"), { target: { value: "2026-08-15" } });
    await pickDept("Line 1 department", "OFFICE");
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(writes()).toHaveLength(1));
    expect(writes()[0]!.body).toMatchObject({
      supplierId: LANDLORD, billDate: "2026-08-15",
      lines: [{ accountCode: "6500", description: "August rent", amount: 3000, qty: null, unitPrice: null }],
    });
  });
});

/* 0689 (Chew ruling 5): a logistics company's bill names the delivery orders it
   is for; each becomes a transport line in its order's channel. Names invented. */
describe("Bill form — Add delivery orders", () => {
  const LORRY = "12121212-1212-4212-8212-121212121212";
  const PARTNER = "14141414-1414-4414-8414-141414141414";
  const DO1 = "13131313-1313-4313-8313-131313131311";
  const DO2 = "13131313-1313-4313-8313-131313131312";
  const DO3 = "13131313-1313-4313-8313-131313131313";

  beforeEach(() => {
    api.routes[`${B}/suppliers`] = { rows: [...suppliers.rows, { id: LORRY, name: "Swift Haulage", kind: "other_creditor" }] };
    const chart = api.routes["/api/finance/ledger/accounts"] as { accounts: unknown[]; roles: Record<string, string> };
    api.routes["/api/finance/ledger/accounts"] = {
      ...chart,
      accounts: [...chart.accounts, { code: "900-T002", name: "LORRY HIRE", kind: "EXPENSE", parent_code: null,
        is_control: false, control_for: null, is_active: true, is_header: false, sort_order: 0 }],
      roles: { ...chart.roles, DELIVERY_TRANSPORT: "900-T002" },
    };
    api.routes[`${B}/bills/delivery-orders`] = { rows: [{ partner_id: PARTNER, name: "Swift Haulage", delivery_orders: [
      { id: DO1, do_no: "DO-7001", delivery_date: "2026-10-08", order_id: "o1", so: 5101,
        department_type: "SHOWROOM", department_id: OUTLET },
      { id: DO2, do_no: "DO-7002", delivery_date: "2026-10-09", order_id: "o2", so: 5102,
        department_type: "SUBSCRIPTION", department_id: null },
      { id: DO3, do_no: "DO-7003", delivery_date: null, order_id: "o3", so: null,
        department_type: null, department_id: null },
    ] }] };
  });

  it("splits the bill's total over the ticked delivery orders, each in its order's channel, and saves the DO link", async () => {
    show(`/finance/bills/new?supplier=${LORRY}`);
    await waitFor(() => expect(screen.getByLabelText("Supplier")).toHaveValue(LORRY));
    fireEvent.change(screen.getByLabelText("Supplier invoice No"), { target: { value: "SH-0921" } });

    fireEvent.click(screen.getByTestId("add-delivery-orders"));
    const modal = await screen.findByRole("dialog");
    fireEvent.change(await within(modal).findByLabelText("Logistics company"), { target: { value: PARTNER } });
    const add = within(modal).getByTestId("add-delivery-order-lines");
    expect(add).toHaveTextContent("Add: tick a delivery order");
    expect(add).toBeDisabled();

    fireEvent.click(within(modal).getByRole("checkbox", { name: "Charge DO-7001" }));
    fireEvent.click(within(modal).getByRole("checkbox", { name: "Charge DO-7002" }));
    expect(add).toHaveTextContent("Add: type each amount, or split the total");
    // RM 100.01 over two: the first takes the odd sen, so the parts add up to the total.
    fireEvent.change(within(modal).getByLabelText("Total on the bill"), { target: { value: "100.01" } });
    fireEvent.click(within(modal).getByRole("button", { name: "Split equally" }));
    expect(within(modal).getByLabelText("DO-7001 amount")).toHaveValue("50.01");
    expect(within(modal).getByLabelText("DO-7002 amount")).toHaveValue("50");
    expect(add).toHaveTextContent("Add 2 lines");
    fireEvent.click(add);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

    expect(screen.getByTestId("line-1-source")).toHaveTextContent("DO-7001");
    expect(screen.getByTestId("line-2-source")).toHaveTextContent("DO-7002");
    expect(screen.getByLabelText("Line 1 description")).toHaveValue("Transport · DO-7001 · SO-5101");
    // The channel is the order's, shown and never picked.
    await waitFor(() => expect(screen.getByTestId("line-1-channel")).toHaveTextContent("Bangsar showroom"));
    expect(screen.getByTestId("line-2-channel")).toHaveTextContent("Subscription");
    expect(screen.queryByLabelText("Line 1 department")).not.toBeInTheDocument();
    // One amount per delivery order: no qty or unit price to type.
    expect(screen.queryByLabelText("Line 1 qty")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Line 1 unit price")).not.toBeInTheDocument();
    await waitFor(() => expect(screen.getByLabelText("Line 1 account").querySelector("option")).toHaveTextContent("900-T002 LORRY HIRE (usual)"));
    expect(screen.getByTestId("bill-form-total")).toHaveTextContent("RM 100.01");

    // A delivery order on the bill is not offered again.
    fireEvent.click(screen.getByTestId("add-delivery-orders"));
    const again = await screen.findByRole("dialog");
    fireEvent.change(await within(again).findByLabelText("Logistics company"), { target: { value: PARTNER } });
    const offered = within(again).getByTestId("delivery-order-candidates");
    expect(offered).toHaveTextContent("DO-7003");
    expect(offered).not.toHaveTextContent("DO-7001");
    expect(offered).not.toHaveTextContent("DO-7002");
    fireEvent.click(within(again).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(writes()).toHaveLength(1));
    expect(writes()[0]!.body).toMatchObject({
      supplierId: LORRY,
      supplierInvoiceNo: "SH-0921",
      lines: [
        { deliveryOrderId: DO1, accountCode: null, description: "Transport · DO-7001 · SO-5101", amount: 50.01,
          qty: null, unitPrice: null, departmentType: null, departmentId: null },
        { deliveryOrderId: DO2, accountCode: null, description: "Transport · DO-7002 · SO-5102", amount: 50,
          qty: null, unitPrice: null, departmentType: null, departmentId: null },
      ],
    });
  });

  it("says so when no delivery order is waiting to be billed", async () => {
    api.routes[`${B}/bills/delivery-orders`] = { rows: [] };
    show(`/finance/bills/new?supplier=${LORRY}`);
    await waitFor(() => expect(screen.getByLabelText("Supplier")).toHaveValue(LORRY));
    fireEvent.click(screen.getByTestId("add-delivery-orders"));
    expect(await within(await screen.findByRole("dialog")).findByText("No delivery order is waiting to be billed."))
      .toBeInTheDocument();
  });

  it("a saved transport line shows its DO No on the bill", async () => {
    api.routes[`${B}/bills/${BILL1}`] = {
      bill: { id: BILL1, bill_no: "BILL-4XK2", status: "confirmed", supplier_id: LORRY, supplier_name: "Swift Haulage",
        supplier_kind: "other_creditor", supplier_invoice_no: "SH-0921", bill_date: "2026-10-10", due_date: null, po_id: null,
        ap_account_code: "405-0000", ap_account_name: "OTHER CREDITORS", total_amount: "50.01", narration: null,
        cancel_reason: null, created_at: "2026-10-10T01:00:00Z", created_by_name: "Aina", confirmed_at: null,
        confirmed_by_name: null, cancelled_at: null, cancelled_by_name: null, entry_no: "JE-1", reversal_entry_no: null },
      lines: [{ line_no: 1, warehouse_receipt_id: null, po_line_id: null, grn_no: null, grn_po_id: null, sku: null,
        description: "Transport · DO-7001 · SO-5101", account_code: "900-T002", account_name: "LORRY HIRE", qty: null,
        unit_price: null, amount: "50.01", po_unit_cost: null, price_diff: null, department_type: "SHOWROOM",
        department_id: OUTLET, delivery_order_id: DO1, do_no: "DO-7001" }],
      payments: [], files: [], events: [], paid_total: "0.00", allocated_total: "0.00", unpaid: "50.01",
      left_to_pay: "50.01", advance_open: null, go_live_on: "2026-09-10", foreign_amount: null,
      can: { edit: false, confirm: false, cancel: false, add_file: true, apply_advance: false, take_advance_off: false },
    };
    api.routes[`${B}/bills/${BILL1}/notes-to-follow-up`] = { rows: [] };
    show(`/finance/bills/${BILL1}`);
    const row = within(await screen.findByTestId("bill-lines")).getAllByRole("row")[1]!;
    expect(row).toHaveTextContent("DO-7001");
    expect(row).not.toHaveTextContent("Not from a GRN");
  });
});

describe("Payment voucher form", () => {
  it("pays two bills plus a bank charge; the total is added up, never typed", async () => {
    show(`/finance/payment-vouchers/new?supplier=${SUP}`);
    fireEvent.click(await screen.findByLabelText("Pay BILL-4XK2"));
    fireEvent.click(screen.getByLabelText("Pay BILL-8PZ7"));
    expect(screen.getByLabelText("Amount for BILL-4XK2")).toHaveValue("1025");
    expect(screen.getByTestId("voucher-form-total")).toHaveTextContent("RM 1,225.00");

    fireEvent.click(screen.getByRole("button", { name: "Add line" }));
    fireEvent.change(screen.getByLabelText("Line 1 account"), { target: { value: "6500" } });
    fireEvent.change(screen.getByLabelText("Line 1 amount"), { target: { value: "1" } });
    await pickDept("Line 1 department", "SUBSCRIPTION");
    expect(screen.getByTestId("voucher-form-total")).toHaveTextContent("RM 1,226.00");

    // The bill's price check shows where Finance ticks it (P2P-4).
    expect(await screen.findByTestId(`price-check-${BILL1}`)).toHaveTextContent("1 line differs from PO");

    fireEvent.change(screen.getByLabelText("Paid from"), { target: { value: "1120" } });
    // 0536: a line without a description cannot be saved, and Save says so.
    expect(screen.getByRole("button", { name: "Save: type the description on line 1" })).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Line 1 description"), { target: { value: "Transfer fee" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(writes()).toHaveLength(1));
    const w = writes()[0]!;
    expect(w).toMatchObject({ url: `${B}/vouchers`, method: "POST" });
    expect(w.body).toMatchObject({
      purpose: "SUPPLIER_BILLS", supplierId: SUP, payFromAccountCode: "1120", payMethod: "BANK_TRANSFER",
      allocations: [{ billId: BILL1, amount: 1025 }, { billId: BILL2, amount: 200 }],
      lines: [{ accountCode: "6500", description: "Transfer fee", amount: 1, departmentType: "SUBSCRIPTION", departmentId: null }],
    });
    expect(w.body).not.toHaveProperty("amount");
    expect(w.body).toMatchObject({ advanceAmount: 0 });
  });

  it("0681: pays a supplier debit note beside a bill, at most what no voucher holds yet", async () => {
    api.routes[`${B}/debit-notes`] = { rows: [debitNoteRow] };
    show(`/finance/payment-vouchers/new?supplier=${SUP}`);
    fireEvent.click(await screen.findByLabelText("Pay BILL-8PZ7"));
    const picks = await screen.findByTestId("voucher-debit-note-picks");
    expect(picks).toHaveTextContent("PDN-20261005-3381");
    expect(picks).toHaveTextContent("LSW-DN-4");
    fireEvent.click(within(picks).getByLabelText("Pay PDN-20261005-3381"));
    // RM 180.00, RM 100.00 already on another voucher: RM 80.00 can still be paid.
    expect(within(picks).getByLabelText("Amount for PDN-20261005-3381")).toHaveValue("80");
    expect(screen.getByTestId("voucher-form-total")).toHaveTextContent("RM 280.00");
    fireEvent.change(screen.getByLabelText("Paid from"), { target: { value: "1120" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(writes()).toHaveLength(1));
    expect(writes()[0]!.body).toMatchObject({
      allocations: [{ billId: BILL2, amount: 200 }, { debitNoteId: DN, amount: 80 }],
    });
  });

  it("0705: pays an opening bill beside a bill, at most what no voucher holds yet", async () => {
    const OB = "99999999-9999-4999-8999-999999999991";
    api.routes[`${B}/opening-bill-outstanding`] = { rows: [{
      item_id: OB, doc_no: "LSW-OLD-77", supplier_id: SUP, supplier_name: "Lumen Sofa Works", doc_date: "2026-07-01",
      due_date: "2026-08-01", total_amount: "500.00", paid_total: "0.00", balance_owing: "500.00", ap_account_code: "2100",
      allocated_total: "150.00", unallocated: "350.00" }] };
    show(`/finance/payment-vouchers/new?supplier=${SUP}`);
    const picks = await screen.findByTestId("voucher-opening-bill-picks");
    expect(picks).toHaveTextContent("LSW-OLD-77");
    fireEvent.click(within(picks).getByLabelText("Pay opening bill LSW-OLD-77"));
    expect(within(picks).getByLabelText("Amount for opening bill LSW-OLD-77")).toHaveValue("350");
    expect(screen.getByTestId("voucher-form-total")).toHaveTextContent("RM 350.00");
    fireEvent.change(screen.getByLabelText("Paid from"), { target: { value: "1120" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(writes()).toHaveLength(1));
    expect(writes()[0]!.body).toMatchObject({ allocations: [{ openingItemId: OB, amount: 350 }] });
  });

  it("0681: a debit note sent from its page arrives ticked", async () => {
    api.routes[`${B}/debit-notes`] = { rows: [debitNoteRow] };
    show(`/finance/payment-vouchers/new?supplier=${SUP}&debitNote=${DN}`);
    const picks = await screen.findByTestId("voucher-debit-note-picks");
    expect(within(picks).getByLabelText("Pay PDN-20261005-3381")).toBeChecked();
    await waitFor(() => expect(within(picks).getByLabelText("Amount for PDN-20261005-3381")).toHaveValue("80"));
  });

  it("a disabled Save names the first thing still missing, top to bottom", async () => {
    show("/finance/payment-vouchers/new");
    expect(await screen.findByRole("button", { name: "Save: pick the supplier" })).toBeDisabled();

    const base = {
      purpose: "SUPPLIER_BILLS" as const, supplierId: SUP, payee: "", voucherDate: "2026-09-10", payFrom: "1120",
      picks: { b1: { on: true, amount: "100" } }, advance: "", lines: [], total: 100,
    };
    const line = { accountCode: "6500", description: "Fee", amount: "5", departmentType: "OFFICE" as const };
    expect(voucherSaveGap({ ...base, purpose: "DIRECT", supplierId: "" })).toBe("Save: type the payee");
    expect(voucherSaveGap({ ...base, voucherDate: "" })).toBe("Save: pick the voucher date");
    expect(voucherSaveGap({ ...base, payFrom: "" })).toBe("Save: pick Paid from");
    expect(voucherSaveGap({ ...base, picks: { b1: { on: true, amount: "" } } })).toBe("Save: type the Pay now amount on each ticked bill");
    expect(voucherSaveGap({ ...base, advance: "abc" })).toBe("Save: type the advance in numbers");
    expect(voucherSaveGap({ ...base, picks: {} })).toBe("Save: tick a bill or type an advance");
    expect(voucherSaveGap({ ...base, lines: [{ ...line, accountCode: "" }] })).toBe("Save: pick the account on line 1");
    expect(voucherSaveGap({ ...base, lines: [line, { ...line, amount: "0" }] })).toBe("Save: type the amount on line 2");
    expect(voucherSaveGap({ ...base, lines: [{ ...line, departmentType: null }] })).toBe("Save: pick the department on line 1");
    expect(voucherSaveGap({ ...base, purpose: "DIRECT", picks: {}, payee: "Tenaga" })).toBe("Save: add a line");
    expect(voucherSaveGap({ ...base, total: 0 })).toBe("Save: the total must be above RM 0.00");
    expect(voucherSaveGap(base)).toBeNull();
  });

  it("Ctrl+S or F3 saves the voucher, and does nothing while Save names a gap", async () => {
    show(`/finance/payment-vouchers/new?supplier=${SUP}`);
    fireEvent.change(await screen.findByLabelText("Advance"), { target: { value: "500" } });
    fireEvent.keyDown(window, { key: "F3" });
    fireEvent.keyDown(window, { key: "s", ctrlKey: true });
    expect(screen.getByRole("button", { name: "Save: pick Paid from" })).toBeDisabled();
    expect(writes()).toHaveLength(0);

    fireEvent.change(screen.getByLabelText("Paid from"), { target: { value: "1120" } });
    fireEvent.keyDown(window, { key: "s", ctrlKey: true });
    await waitFor(() => expect(writes()).toHaveLength(1));
    expect(writes()[0]!.body).toMatchObject({ supplierId: SUP, advanceAmount: 500 });
  });

  it("a bill with no Price Check shows an empty cell, never a dash", async () => {
    api.routes[`${B}/bills`] = { rows: [billRow({})] };
    show(`/finance/payment-vouchers/new?supplier=${SUP}`);
    expect(await screen.findByTestId(`price-check-${BILL1}`)).toHaveTextContent("1 line differs from PO");
    expect(screen.getByTestId(`price-check-${BILL2}`)).toBeEmptyDOMElement();
  });

  it("Paid from offers cash and banks in use, never a holding account (0512)", async () => {
    show("/finance/payment-vouchers/new");
    const paidFrom = await screen.findByLabelText("Paid from");
    await waitFor(() => expect(within(paidFrom).getAllByRole("option")).toHaveLength(4));
    const offered = within(paidFrom).getAllByRole("option").map((o) => (o as HTMLOptionElement).value);
    expect(offered).toEqual(["", "1110", "1120", "1121"]);
    expect(paidFrom.closest("div.grid")).toHaveClass("grid", "grid-cols-1", "md:grid-cols-2", "gap-4");
  });

  it("an advance before the bill needs no bill ticked, and is sent as advanceAmount (0484)", async () => {
    show(`/finance/payment-vouchers/new?supplier=${SUP}`);
    fireEvent.change(await screen.findByLabelText("Advance"), { target: { value: "500" } });
    expect(screen.getByTestId("voucher-form-total")).toHaveTextContent("RM 500.00");
    fireEvent.change(screen.getByLabelText("Paid from"), { target: { value: "1120" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(writes()).toHaveLength(1));
    expect(writes()[0]!.body).toMatchObject({ purpose: "SUPPLIER_BILLS", supplierId: SUP, advanceAmount: 500, allocations: [] });
  });

  it("a direct payment sends lines and no bills", async () => {
    show("/finance/payment-vouchers/new");
    fireEvent.change(await screen.findByLabelText("Purpose"), { target: { value: "DIRECT" } });
    expect(screen.queryByText("Bills to pay")).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Payee"), { target: { value: "Quickfix Plumbing" } });
    fireEvent.click(screen.getByRole("button", { name: "Add line" }));
    fireEvent.change(screen.getByLabelText("Line 1 account"), { target: { value: "6500" } });
    fireEvent.change(screen.getByLabelText("Line 1 amount"), { target: { value: "150" } });
    await pickDept("Line 1 department", "OFFICE");
    fireEvent.change(screen.getByLabelText("Line 1 description"), { target: { value: "Pipe repair" } });
    fireEvent.change(screen.getByLabelText("Paid from"), { target: { value: "1110" } });
    fireEvent.change(screen.getByLabelText("Method"), { target: { value: "CASH" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(writes()).toHaveLength(1));
    expect(writes()[0]!.body).toMatchObject({
      purpose: "DIRECT", supplierId: null, payeeName: "Quickfix Plumbing", payFromAccountCode: "1110",
      payMethod: "CASH", allocations: [], lines: [{ accountCode: "6500", amount: 150 }],
    });
  });

  it("0645: a voucher made from a payment request starts from what was asked, and answers it once saved", async () => {
    const REQ = "abababab-0000-4000-8000-000000000001";
    api.routes[`/api/finance/payment-requests/${REQ}`] = {
      request: { id: REQ, request_no: "PRQ261003-4821", status: "submitted", requested_by: "u", requested_by_name: "Aina",
        payee_name: "Bayview Properties", amount: "3500.00", pay_by: null, purpose: "October rent, PJ showroom", note: null,
        bank_name: "Maybank", bank_account_no: "514012345678", bank_account_holder: "Bayview Properties Sdn Bhd",
        bill_no: "BV-1007", bill_date: "2026-10-01", return_note: null, decided_at: null, decided_by_name: null,
        created_at: "2026-10-03T02:00:00Z", updated_at: "2026-10-03T02:00:00Z", file_count: 1, voucher: null, bill: null },
      files: [], events: [], finance: true, can: { edit: false, withdraw: false, add_file: true, return: true, answer: true },
    };
    show(`/finance/payment-vouchers/new?request=${REQ}`);
    await waitFor(() => expect(screen.getByLabelText("Payee")).toHaveValue("Bayview Properties"));
    expect(screen.getByLabelText("Purpose")).toHaveValue("DIRECT");
    expect(screen.getByLabelText("Line 1 description")).toHaveValue("October rent, PJ showroom");
    expect(screen.getByLabelText("Line 1 amount")).toHaveValue("3500.00");
    expect(screen.getByLabelText("Note")).toHaveValue("Payment request PRQ261003-4821 · October rent, PJ showroom · pay to Maybank 514012345678 Bayview Properties Sdn Bhd");
    fireEvent.change(screen.getByLabelText("Line 1 account"), { target: { value: "6500" } });
    await pickDept("Line 1 department", "OFFICE");
    fireEvent.change(screen.getByLabelText("Paid from"), { target: { value: "1120" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(writes()).toHaveLength(2));
    expect(writes()[1]).toMatchObject({ url: `/api/finance/payment-requests/${REQ}/answer`, method: "POST",
      body: { voucherId: "33333333-3333-4333-8333-333333333333" } });
  });
});

describe("Payment voucher detail", () => {
  it("0681: lists the debit notes it pays beside the bills", async () => {
    api.routes[`${B}/vouchers/${PV}`] = {
      ...voucherDoc({ status: "draft", can: {} }),
      debit_notes: [{ debit_note_id: DN, note_no: "PDN-20261005-3381", supplier_note_no: "LSW-DN-4", note_date: "2026-10-05",
        due_date: null, note_total: "180.00", ap_account_code: "2110", amount_applied: "80.00" }],
    };
    show(`/finance/payment-vouchers/${PV}`);
    const table = await screen.findByTestId("voucher-debit-notes");
    expect(table).toHaveTextContent("PDN-20261005-3381");
    expect(table).toHaveTextContent("LSW-DN-4");
    expect(table).toHaveTextContent("No due date");
    expect(table).toHaveTextContent("RM 80.00");
    expect(within(table).getByRole("link", { name: "PDN-20261005-3381" })).toHaveAttribute("href", `/finance/debit-notes/${DN}`);
  });

  it("offers exactly the step the database allows — Approve payment — and posts it", async () => {
    api.routes[`${B}/vouchers/${PV}`] = voucherDoc({ status: "checked", can: { approve: true, reject: true } });
    show(`/finance/payment-vouchers/${PV}`);
    await screen.findByTestId("voucher-amount");
    expect(screen.getByTestId("voucher-status")).toHaveTextContent("Checked");
    expect(screen.queryByRole("button", { name: "Prepare voucher" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Check voucher" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Return to draft" })).toBeInTheDocument();
    expect(screen.getByTestId("voucher-bills")).toHaveTextContent("BILL-8PZ7");
    expect(screen.getByRole("button", { name: "Print" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Approve payment" }));
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toHaveTextContent("Approve paying RM 1,225.00 to Lumen Sofa Works from 1120 Bank");
    fireEvent.click(within(dialog).getByRole("button", { name: "Approve payment" }));
    await waitFor(() => expect(writes()).toHaveLength(1));
    expect(writes()[0]).toMatchObject({ url: `${B}/vouchers/${PV}/approve`, method: "POST" });
  });

  it("tells the preparer someone else checks it, and offers them no step", async () => {
    api.routes[`${B}/vouchers/${PV}`] = voucherDoc({ status: "prepared", can: { reject: true }, you_prepared: true });
    show(`/finance/payment-vouchers/${PV}`);
    expect(await screen.findByTestId("voucher-self-note"))
      .toHaveTextContent("You prepared this voucher, so someone else checks and approves it.");
    expect(screen.queryByRole("button", { name: "Check voucher" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Approve payment" })).not.toBeInTheDocument();
  });

  it("cancelling an approved voucher needs a reason and sends it", async () => {
    api.routes[`${B}/vouchers/${PV}`] = voucherDoc({ status: "approved", can: { cancel: true } });
    show(`/finance/payment-vouchers/${PV}`);
    fireEvent.click(await screen.findByRole("button", { name: "Cancel voucher" }));
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toHaveTextContent("The ledger entry is reversed on");
    const go = within(dialog).getByRole("button", { name: "Cancel voucher" });
    expect(go).toBeDisabled();
    fireEvent.change(within(dialog).getByLabelText("Reason"), { target: { value: "Paid twice" } });
    fireEvent.click(go);
    await waitFor(() => expect(writes()).toHaveLength(1));
    expect(writes()[0]).toMatchObject({ url: `${B}/vouchers/${PV}/cancel`, body: { reason: "Paid twice" } });
  });

  /* 0636 (Chew 2026-10-03): where the money goes, from Finance's own supplier details. */
  it("a voucher still to be paid shows where the money goes", async () => {
    api.routes[`${B}/vouchers/${PV}`] = voucherDoc({ status: "checked", can: { approve: true } });
    show(`/finance/payment-vouchers/${PV}`);
    expect(await screen.findByTestId("voucher-pay-to")).toHaveTextContent("Maybank · 514012345678 · Lumen Sofa Works Sdn Bhd");
  });

  it("an approved voucher no longer shows today's bank details", async () => {
    api.routes[`${B}/vouchers/${PV}`] = voucherDoc({ status: "approved", can: {} });
    show(`/finance/payment-vouchers/${PV}`);
    await screen.findByTestId("voucher-amount");
    expect(screen.queryByTestId("voucher-pay-to")).not.toBeInTheDocument();
  });

  it("a draft with no bank yet says so (0666)", async () => {
    const doc = voucherDoc({ status: "draft", can: { edit: true } });
    api.routes[`${B}/vouchers/${PV}`] = { ...doc,
      voucher: { ...doc.voucher, pay_from_account_code: null, pay_from_name: null },
      events: [{ action: "month_close", note: "Dealer commission September 2026", at: "2026-10-01T01:00:00Z", actor_name: null }] };
    show(`/finance/payment-vouchers/${PV}`);
    await screen.findByTestId("voucher-amount");
    expect(screen.getByText("Not chosen yet")).toBeInTheDocument();
    // The month close raised it: its history names no one.
    expect(screen.getByText(/^Raised by the month close · .* · Dealer commission September 2026$/)).toBeInTheDocument();
    expect(screen.queryByText(/Name not available/)).not.toBeInTheDocument();
  });

  it("a failed read of the bank details says so, never 'no account'", async () => {
    api.fail.add(`${B}/supplier-finance`);
    api.routes[`${B}/vouchers/${PV}`] = voucherDoc({ status: "prepared", can: {} });
    show(`/finance/payment-vouchers/${PV}`);
    expect(await screen.findByText("Bank details could not be loaded")).toBeInTheDocument();
  });
});

describe("Payment voucher form · pay to (0636)", () => {
  it("names the supplier's bank account once the supplier is chosen", async () => {
    show("/finance/payment-vouchers/new");
    const supplier = await screen.findByLabelText("Supplier");
    await screen.findByRole("option", { name: /Lumen Sofa Works/ });
    fireEvent.change(supplier, { target: { value: SUP } });
    expect(await screen.findByTestId("voucher-form-pay-to")).toHaveTextContent("Pay to Maybank · 514012345678 · Lumen Sofa Works Sdn Bhd");
    fireEvent.change(supplier, { target: { value: LANDLORD } });
    expect(await screen.findByTestId("voucher-form-pay-to")).toHaveTextContent("No bank account on file");
  });
});

const APP = "99999999-9999-4999-8999-999999999991";
const MB = "99999999-9999-4999-8999-999999999992";
const advanceOf = () => ({
  advance_amount: "500.00", applied_total: "200.00", money_back_total: "0.00", advance_open: "300.00",
  applications: [{ id: APP, bill_id: BILL1, bill_no: "BILL-4XK2", supplier_invoice_no: "LSW-901", bill_date: "2026-09-10",
    amount: "200.00", status: "applied", created_at: "2026-09-12T01:00:00Z", created_by_name: "Aina",
    cancelled_at: null, cancelled_by_name: null, cancel_reason: null },
  { id: "99999999-9999-4999-8999-999999999993", bill_id: BILL2, bill_no: "BILL-8PZ7", supplier_invoice_no: "LSW-902",
    bill_date: "2026-09-10", amount: "100.00", status: "cancelled", created_at: "2026-09-11T05:00:00Z",
    created_by_name: "Aina", cancelled_at: "2026-09-11T06:00:00Z", cancelled_by_name: "Boon",
    cancel_reason: "Supplier sent a new invoice" }],
  money_back: [{ id: MB, money_back_no: "SMB-20260912-4821", money_back_date: "2026-09-12", money_account_code: "1120",
    money_account_name: "Bank", amount: "50.00", reference: null, narration: null, status: "posted", entry_no: "JE-1",
    reversal_entry_no: null, created_at: "2026-09-12T02:00:00Z", created_by_name: "Aina", voided_at: null,
    voided_by_name: null, void_reason: null }],
});

describe("Supplier advance (0484–0485)", () => {
  it("the voucher shows what is left of the advance, and applies it to a bill", async () => {
    api.routes[`${B}/vouchers/${PV}`] = voucherDoc({ status: "approved", advance_amount: "500.00",
      advance: advanceOf(), can: { apply_advance: true, take_advance_off: true, money_back: true } });
    show(`/finance/payment-vouchers/${PV}`);
    expect(await screen.findByTestId("voucher-advance-left")).toHaveTextContent("RM 300.00");
    const appRows = within(screen.getByTestId("voucher-advance-applications")).getAllByRole("row");
    // Row 0 is the header ("Applied" is also a column title there).
    expect(appRows[1]!).toHaveTextContent("BILL-4XK2");
    expect(within(appRows[1]!).getByText("Applied")).toBeInTheDocument();
    expect(within(appRows[1]!).getByRole("button", { name: "Take advance off" })).toBeInTheDocument();
    expect(appRows[2]!).toHaveTextContent("Taken off: Supplier sent a new invoice");
    expect(within(appRows[2]!).queryByRole("button", { name: "Take advance off" })).not.toBeInTheDocument();
    expect(screen.getByTestId("voucher-money-back")).toHaveTextContent("SMB-20260912-4821");
    // An approver-only step is not offered to this person.
    expect(screen.queryByRole("button", { name: "Cancel money back" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Apply advance" }));
    const dialog = await screen.findByRole("dialog");
    fireEvent.change(await within(dialog).findByLabelText("Bill"), { target: { value: BILL1 } });
    // Defaults to the smaller of what is left of the advance and of the bill.
    expect(within(dialog).getByLabelText("Amount")).toHaveValue("300");
    fireEvent.click(within(dialog).getByRole("button", { name: "Apply advance" }));
    await waitFor(() => expect(writes()).toHaveLength(1));
    expect(writes()[0]).toMatchObject({ url: `${B}/vouchers/${PV}/advance-applications`,
      body: { billId: BILL1, amount: 300 } });
  });

  it("taking an advance off needs a reason", async () => {
    api.routes[`${B}/vouchers/${PV}`] = voucherDoc({ status: "approved", advance_amount: "500.00",
      advance: advanceOf(), can: { take_advance_off: true } });
    show(`/finance/payment-vouchers/${PV}`);
    fireEvent.click((await screen.findAllByRole("button", { name: "Take advance off" }))[0]!);
    const dialog = await screen.findByRole("dialog");
    fireEvent.change(within(dialog).getByLabelText("Reason"), { target: { value: "Wrong bill" } });
    fireEvent.click(within(dialog).getByRole("button", { name: "Take advance off" }));
    await waitFor(() => expect(writes()).toHaveLength(1));
    expect(writes()[0]).toMatchObject({ url: `${B}/advance-applications/${APP}/cancel`, body: { reason: "Wrong bill" } });
  });

  it("money back names the account it came into and carries a key against a double press", async () => {
    api.routes[`${B}/vouchers/${PV}`] = voucherDoc({ status: "approved", advance_amount: "500.00",
      advance: advanceOf(), can: { money_back: true } });
    show(`/finance/payment-vouchers/${PV}`);
    fireEvent.click(await screen.findByRole("button", { name: "Record money back" }));
    const dialog = await screen.findByRole("dialog");
    const go = within(dialog).getByRole("button", { name: "Record money back" });
    expect(go).toBeDisabled();
    const into = await within(dialog).findByLabelText("Received into");
    // Money back may come into a holding account (a card refund); never one out of use.
    expect(within(into).getAllByRole("option").map((o) => (o as HTMLOptionElement).value))
      .toEqual(["", "1110", "1120", "1121", "1131"]);
    fireEvent.change(into, { target: { value: "1120" } });
    fireEvent.change(within(dialog).getByLabelText("Amount"), { target: { value: "301" } });
    expect(dialog).toHaveTextContent("More than the advance left");
    expect(go).toBeDisabled();
    fireEvent.change(within(dialog).getByLabelText("Amount"), { target: { value: "120" } });
    // The first press fails; a press with a changed amount must not reuse its key.
    api.fail.add(`${B}/vouchers/${PV}/money-back`);
    fireEvent.click(go);
    await waitFor(() => expect(writes()).toHaveLength(1));
    const first = writes()[0]!;
    expect(first).toMatchObject({ url: `${B}/vouchers/${PV}/money-back`, body: { moneyAccountCode: "1120", amount: 120 } });
    const key1 = (first.body as { idempotencyKey: string }).idempotencyKey;
    expect(key1).toMatch(/^[0-9a-f-]{36}$/);

    api.fail.clear();
    fireEvent.change(within(dialog).getByLabelText("Amount"), { target: { value: "110" } });
    await waitFor(() => expect(go).not.toBeDisabled());
    fireEvent.click(go);
    await waitFor(() => expect(writes()).toHaveLength(2));
    const second = writes()[1]!;
    expect(second.body).toMatchObject({ amount: 110 });
    expect((second.body as { idempotencyKey: string }).idempotencyKey).not.toBe(key1);
  });

  it("money back never offers an empty account list while the accounts load or fail", async () => {
    api.routes[`${B}/vouchers/${PV}`] = voucherDoc({ status: "approved", advance_amount: "500.00",
      advance: advanceOf(), can: { money_back: true } });
    api.fail.add(MONEY);
    show(`/finance/payment-vouchers/${PV}`);
    fireEvent.click(await screen.findByRole("button", { name: "Record money back" }));
    const dialog = await screen.findByRole("dialog");
    expect(await within(dialog).findByText("The accounts could not be loaded. Try again.")).toBeInTheDocument();
    expect(within(dialog).queryByLabelText("Received into")).not.toBeInTheDocument();
  });

  it("a cancelled voucher does not say its advance is waiting to be paid", async () => {
    api.routes[`${B}/vouchers/${PV}`] = voucherDoc({ status: "cancelled", advance_amount: "500.00",
      advance: { ...advanceOf(), advance_open: null, applications: [], money_back: [] }, can: {} });
    show(`/finance/payment-vouchers/${PV}`);
    const card = await screen.findByTestId("voucher-advance");
    expect(card).toHaveTextContent("RM 500.00");
    expect(screen.getByTestId("voucher-advance-cancelled"))
      .toHaveTextContent("This voucher is cancelled, so its advance was never paid or has been reversed.");
    expect(card).not.toHaveTextContent("Not paid yet");
    expect(screen.queryByTestId("voucher-advance-left")).not.toBeInTheDocument();
    expect(card).not.toHaveTextContent("Applied to bills");
    expect(within(card).queryByRole("button")).not.toBeInTheDocument();
  });

  it("the bill lists an advance knocked off it, and applies one", async () => {
    api.routes[`${B}/bills/${BILL1}`] = {
      bill: { id: BILL1, bill_no: "BILL-4XK2", status: "confirmed", supplier_id: SUP, supplier_name: "Lumen Sofa Works",
        supplier_kind: "supplier", supplier_invoice_no: "LSW-901", bill_date: "2026-09-10", due_date: null, po_id: null,
        ap_account_code: "2110", ap_account_name: "Trade payables", total_amount: "1025.00", narration: null,
        cancel_reason: null, created_at: "2026-09-10T01:00:00Z", created_by_name: "Aina", confirmed_at: null,
        confirmed_by_name: null, cancelled_at: null, cancelled_by_name: null, entry_no: "JE-2", reversal_entry_no: null },
      lines: [],
      payments: [{ kind: "advance", application_id: APP, voucher_id: PV, voucher_no: "PV-9M3Q", status: "applied",
        voucher_date: "2026-09-11", applied_on: "2026-09-12", amount_applied: "200.00" }],
      files: [], events: [], paid_total: "200.00", allocated_total: "200.00", unpaid: "825.00", left_to_pay: "825.00",
      advance_open: "300.00", go_live_on: "2026-09-10",
      can: { edit: false, confirm: false, cancel: false, add_file: false, apply_advance: true, take_advance_off: true },
    };
    show(`/finance/bills/${BILL1}`);
    const card = await screen.findByTestId("bill-payments");
    expect(card).toHaveTextContent("Advance from PV-9M3Q · Applied");
    expect(within(card).getByRole("button", { name: "Take advance off" })).toBeInTheDocument();
    fireEvent.click(within(card).getByRole("button", { name: "Apply advance" }));
    const dialog = await screen.findByRole("dialog");
    fireEvent.change(await within(dialog).findByLabelText("Advance"), { target: { value: PV } });
    expect(within(dialog).getByLabelText("Amount")).toHaveValue("300");
    fireEvent.click(within(dialog).getByRole("button", { name: "Apply advance" }));
    await waitFor(() => expect(writes()).toHaveLength(1));
    expect(writes()[0]).toMatchObject({ url: `${B}/vouchers/${PV}/advance-applications`,
      body: { billId: BILL1, amount: 300 } });
  });

  it("0642: the bill lists a credit note knocked off it, linked to the credit note where it is taken off", async () => {
    const NOTE = "22222222-2222-4222-8222-222222222222";
    api.routes[`${B}/bills/${BILL1}`] = {
      bill: { id: BILL1, bill_no: "BILL-4XK2", status: "confirmed", supplier_id: SUP, supplier_name: "Lumen Sofa Works",
        supplier_kind: "supplier", supplier_invoice_no: "LSW-901", bill_date: "2026-09-10", due_date: null, po_id: null,
        ap_account_code: "2110", ap_account_name: "Trade payables", total_amount: "1025.00", narration: null,
        cancel_reason: null, created_at: "2026-09-10T01:00:00Z", created_by_name: "Aina", confirmed_at: null,
        confirmed_by_name: null, cancelled_at: null, cancelled_by_name: null, entry_no: "JE-2", reversal_entry_no: null },
      lines: [],
      payments: [{ kind: "credit_note", application_id: APP, voucher_id: NOTE, voucher_no: "SCN-20260920-4821", status: "applied",
        voucher_date: "2026-09-20", applied_on: "2026-09-20", amount_applied: "100.00" }],
      files: [], events: [], paid_total: "100.00", allocated_total: "100.00", unpaid: "925.00", left_to_pay: "925.00",
      advance_open: "0.00", go_live_on: "2026-09-10",
      can: { edit: false, confirm: false, cancel: false, add_file: false, apply_advance: false, take_advance_off: true },
    };
    show(`/finance/bills/${BILL1}`);
    const row = await screen.findByTestId(`bill-credit-note-${NOTE}`);
    expect(row).toHaveTextContent("Credit note SCN-20260920-4821 · Applied · Sun, 20 Sep · RM 100.00");
    expect(within(row).getByRole("link", { name: "SCN-20260920-4821" })).toHaveAttribute("href", `/finance/credit-notes/${NOTE}`);
    expect(within(row).queryByRole("button")).not.toBeInTheDocument();
  });
});

describe("Unpaid by Supplier", () => {
  /** Five columns show at first (Finance look, 2026-10-13); the rest are shown through Columns. */
  const heads = () => [...document.querySelectorAll<HTMLElement>("thead th")].map((th) => th.title).filter(Boolean);
  const showColumn = (label: string) => {
    if (!screen.queryByRole("checkbox", { name: label })) (fireEvent.click(screen.getByRole("button", { name: "Page tools" })), fireEvent.click(screen.getByRole("menuitem", { name: "Columns" })));
    fireEvent.click(screen.getByRole("checkbox", { name: label }));
  };

  it("shows five columns at first; the rest wait in Columns", async () => {
    show("/finance/ap-outstanding");
    await screen.findByText("Lumen Sofa Works");
    expect(heads()).toEqual(["Supplier", "Unpaid Bills", "Unpaid", "Advance Left", "Unpaid After Advance and Credit"]);
    (fireEvent.click(screen.getByRole("button", { name: "Page tools" })), fireEvent.click(screen.getByRole("menuitem", { name: "Columns" })));
    for (const held of ["Creditor Type", "Billed", "Paid", "Debit Notes Unpaid", "Credit Left",
      "On a Voucher, Not Approved", "Not on a Voucher", "Oldest Unpaid Bill"]) {
      expect(screen.getByRole("checkbox", { name: held })).not.toBeChecked();
    }
  });

  it("a supplier with nothing open shows only with Show all suppliers", async () => {
    const owed = (api.routes[`${B}/outstanding`] as { rows: Array<Record<string, unknown>> }).rows[0]!;
    api.routes[`${B}/outstanding`] = { rows: [owed, { ...owed, supplier_id: "33333333-3333-4333-8333-333333333333",
      supplier_name: "Quiet Timber", billed_total: "500.00", paid_total: "500.00", allocated_total: "0.00",
      balance_owing: "0.00", uncommitted: "0.00", open_bills: 0, oldest_unpaid_bill_date: null,
      advance_open: "0.00", credit_open: "0.00", debit_open: "0.00", net_owing: "0.00" }] };
    show("/finance/ap-outstanding");
    await screen.findByText("Lumen Sofa Works");
    expect(screen.queryByText("Quiet Timber")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "Show all suppliers" }));
    const quiet = (await screen.findByText("Quiet Timber")).closest("tr")!;
    // Nothing open: every zero, and the zero Unpaid Bills count, is a blank cell.
    expect(quiet).not.toHaveTextContent("RM");
    expect(within(quiet).queryByText("0")).not.toBeInTheDocument();
  });

  it("0642: a credit note not knocked off yet is Credit Left, and comes off what is owed", async () => {
    const NOTE = "22222222-2222-4222-8222-222222222222";
    const owed = (api.routes[`${B}/outstanding`] as { rows: Array<Record<string, unknown>> }).rows[0]!;
    api.routes[`${B}/outstanding`] = { rows: [{ ...owed, credit_open: "150.00", net_owing: "775.00" }] };
    api.routes[`${B}/credit-notes`] = { rows: [
      { id: NOTE, note_no: "SCN-20260920-4821", status: "confirmed", supplier_id: SUP, supplier_name: "Lumen Sofa Works",
        supplier_kind: "supplier", supplier_note_no: "LSW-CN-7", note_date: "2026-09-20", ap_account_code: "2110",
        total_amount: "350.00", applied_total: "200.00", credit_open: "150.00", file_count: 0, created_at: "2026-09-20T02:00:00Z" },
    ] };
    show("/finance/ap-outstanding");
    await screen.findByText("Lumen Sofa Works");
    expect(screen.getByText("RM 775.00")).toBeInTheDocument();
    // Credit Left waits in Columns until it is asked for.
    expect(heads()).not.toContain("Credit Left");
    expect(screen.queryByText("RM 150.00")).not.toBeInTheDocument();
    showColumn("Credit Left");
    expect(heads()).toContain("Credit Left");
    expect(screen.getByText("RM 150.00")).toBeInTheDocument();
    fireEvent.click(screen.getAllByTitle("Show unpaid bills")[0]!);
    expect(await screen.findByTestId(`ap-outstanding-credits-${SUP}`))
      .toHaveTextContent("SCN-20260920-4821 · Sun, 20 Sep · RM 150.00 left of RM 350.00");
  });

  it("0681: a debit note not paid yet is Debit Notes Unpaid, added to Unpaid, and listed under the supplier", async () => {
    const owed = (api.routes[`${B}/outstanding`] as { rows: Array<Record<string, unknown>> }).rows[0]!;
    api.routes[`${B}/outstanding`] = { rows: [{ ...owed, debit_open: "180.00", net_owing: "1105.00" }] };
    api.routes[`${B}/debit-notes`] = { rows: [debitNoteRow] };
    show("/finance/ap-outstanding");
    await screen.findByText("Lumen Sofa Works");
    // Debit Notes Unpaid waits in Columns until it is asked for.
    expect(heads()).not.toContain("Debit Notes Unpaid");
    expect(screen.queryByText("RM 180.00")).not.toBeInTheDocument();
    showColumn("Debit Notes Unpaid");
    expect(heads()).toContain("Debit Notes Unpaid");
    expect(screen.getByText("RM 180.00")).toBeInTheDocument();
    // Unpaid is the bills' RM 1,225.00 and the debit note's RM 180.00.
    expect(screen.getByTestId("ap-outstanding-summary")).toHaveTextContent("1 supplier · RM 1,405.00 unpaid");
    expect(screen.getByText("RM 1,105.00")).toBeInTheDocument();
    fireEvent.click(screen.getAllByTitle("Show unpaid bills")[0]!);
    expect(await screen.findByTestId(`supplier-debits-${SUP}`))
      .toHaveTextContent("PDN-20261005-3381 · LSW-DN-4 · Mon, 5 Oct · due Wed, 4 Nov · RM 180.00 unpaid");
  });

  it("shows what is owed per supplier, and what already sits on a voucher", async () => {
    show("/finance/ap-outstanding");
    await screen.findByText("Lumen Sofa Works");
    // On a voucher, not approved: shown through Columns.
    expect(screen.queryByText("RM 1,025.00")).not.toBeInTheDocument();
    showColumn("On a Voucher, Not Approved");
    expect(screen.getByText("RM 1,025.00")).toBeInTheDocument();
    expect(screen.getByTestId("ap-outstanding-summary")).toHaveTextContent("1 supplier · RM 1,225.00 unpaid");
    // 0484: the advance left and what is owed after it, both from the database.
    expect(screen.getByText("RM 300.00")).toBeInTheDocument();
    expect(screen.getByText("RM 925.00")).toBeInTheDocument();
  });

  it("under a supplier, every advance and what is left of it (P2P-12)", async () => {
    show("/finance/ap-outstanding");
    await screen.findByText("Lumen Sofa Works");
    fireEvent.click(screen.getAllByTitle("Show unpaid bills")[0]!);
    expect(await screen.findByTestId(`ap-outstanding-advances-${SUP}`))
      .toHaveTextContent("PV-9M3Q · Fri, 11 Sep · RM 300.00 left of RM 500.00");
  });
});

describe("payables words and sums", () => {
  it("never shows a raw value or a fake zero", () => {
    expect(word(VOUCHER_STATUS_WORD, "approved")).toBe("Approved");
    expect(word(VOUCHER_STATUS_WORD, "released")).toBe("Not known");
    expect(money(null)).toBe("");
    expect(money("abc")).toBe("");
    expect(priceDiffWord(-2.5)).toBe("RM 2.50 below PO price");
    expect(priceDiffWord(null)).toBe("No PO price");
    expect(refusal({ body: { code: "not_finance_approver" }, message: "x" })).toBe("Only a finance approver can do this.");
    expect(refusal(new Error("A voucher needs a bill."))).toBe("A voucher needs a bill.");
  });

  it("adds a line and a voucher the way the database does", () => {
    expect(lineAmount({ qty: "3", unitPrice: "0.07", amount: "" })).toBe(0.21);
    expect(lineAmount({ qty: "", unitPrice: "", amount: "12.5" })).toBe(12.5);
    expect(lineAmount({ qty: "", unitPrice: "", amount: "" })).toBeNull();
    const picks = { a: { on: true, amount: "10.10" }, b: { on: false, amount: "99" } };
    expect(voucherTotal("SUPPLIER_BILLS", picks, [{ amount: "0.20" }])).toBe(10.3);
    expect(voucherTotal("DIRECT", picks, [{ amount: "0.20" }])).toBe(0.2);
    expect(voucherTotal("SUPPLIER_BILLS", picks, [], "250.05")).toBe(260.15);
    expect(voucherTotal("DIRECT", picks, [], "250")).toBe(0);
  });
});
