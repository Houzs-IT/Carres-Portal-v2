// Carres payment forms (M1/M3/M4/M5): the form is real, the save goes to the IT package endpoint, and while that
// endpoint is not deployed the person is told nothing was saved — never a fake success, never sample slips.
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

const calls: Array<{ path: string; init?: RequestInit }> = [];
vi.mock("../vendor/scm/lib/authed-fetch", async (orig) => ({
  ...(await orig<object>()),
  authedFetch: vi.fn((path: string, init?: RequestInit) => {
    calls.push({ path, init });
    return Promise.reject(Object.assign(new Error("Not found"), { status: 404 }));
  }),
}));

import { CarresFormDialog } from "./CarresFormDialog";
import { PaymentCheckDialog } from "./PaymentCheckDialog";
import { carresUpload } from "./pendingBackend";

describe("Carres payment forms", () => {
  it("keeps Save off until the amount and the slip are given, then says Not saved (M5)", async () => {
    render(
      <CarresFormDialog title="Upload slip · TEST" fields={[
        { key: "amount", label: "Amount paid (RM)", kind: "money" },
        { key: "slip", label: "Slip (photo or PDF)", kind: "file" },
      ]} saveLabel="Upload" onClose={() => {}}
        onSave={(v, f) => carresUpload("/carres-delivery/payment-slips/TEST", v, f, "M5")} />,
    );
    const save = screen.getByRole("button", { name: "Upload" }) as HTMLButtonElement;
    expect(save.disabled).toBe(true);
    fireEvent.change(screen.getByLabelText("Amount paid (RM)"), { target: { value: "0" } });
    expect(save.disabled).toBe(true);
    fireEvent.change(screen.getByLabelText("Amount paid (RM)"), { target: { value: "120.50" } });
    expect(save.disabled).toBe(true);
    fireEvent.change(screen.getByLabelText("Slip (photo or PDF)"), { target: { files: [new File(["x"], "slip.jpg", { type: "image/jpeg" })] } });
    expect(save.disabled).toBe(false);
    fireEvent.click(save);
    expect((await screen.findByRole("alert")).textContent).toContain("Not saved. This needs the IT backend item M5");
    const last = calls[calls.length - 1];
    expect(last.path).toBe("/carres-delivery/payment-slips/TEST");
    expect(last.init?.body).toBeInstanceOf(FormData);
  });

  it("shows no slip and names M3 while the slip list is not deployed", async () => {
    render(<PaymentCheckDialog soDocNo="CR-SO-TEST" onClose={() => {}} />);
    await waitFor(() => expect(screen.getByText(/needs the IT backend item M3/)).toBeTruthy());
    expect(screen.queryByRole("button", { name: "Verify" })).toBeNull();
  });
});
