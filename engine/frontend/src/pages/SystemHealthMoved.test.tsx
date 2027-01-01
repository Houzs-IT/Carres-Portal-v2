import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const get = vi.hoisted(() => vi.fn());
vi.mock("../api/client", async (real) => ({ ...(await real<Record<string, unknown>>()), api: { get } }));
vi.mock("../components/DataTable", () => ({
  DataTable: ({ rows, columns }: { rows: unknown[]; columns: Array<{ key: string; getValue: (r: unknown) => string }> }) => (
    <ul>{rows.map((r, i) => <li key={i}>{columns.map((c) => c.getValue(r)).join(" | ")}</li>)}</ul>
  ),
}));

const { ChangeHistory } = await import("./ChangeHistory");
const { SystemHealthMoved } = await import("./SystemHealthMoved");
const page = (el: React.ReactElement, at = "/") => render(
  <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    <MemoryRouter initialEntries={[at]}>{el}</MemoryRouter>
  </QueryClientProvider>,
);

describe("the old System Health address", () => {
  it("says where it went, opens the hub's Carres tab outside the frame, and points to Change History", () => {
    page(<SystemHealthMoved />);
    expect(screen.getByText("System Health moved to IT Support")).toBeTruthy();
    const hub = screen.getByRole("link", { name: /Open IT Support/ });
    expect(hub.getAttribute("href")).toBe("https://support.houzscentury.com/health?tab=CARRES");
    expect(hub.getAttribute("target")).toBe("_blank");
    expect(screen.getByRole("link", { name: "Change History" }).getAttribute("href")).toBe("/change-history");
  });
});

describe("Change History", () => {
  beforeEach(() => get.mockReset());
  afterEach(() => vi.clearAllMocks());

  it("lists who changed what for the time in the address", async () => {
    get.mockResolvedValue({ success: true, data: [{ id: 1, created_at: "2027-01-01T01:00:00Z", actor_id: 4, actor_email: null, action: "role.update", entity_type: "role", entity_id: "9", summary: null }], summary: { byAction: [{ action: "role.update", n: 1 }], byResource: [] } });
    page(<ChangeHistory />, "/change-history?range=7d&sensitive=1");
    expect(await screen.findByText("2027-01-01T01:00:00Z | #4 | role.update | role 9")).toBeTruthy();
    expect(get).toHaveBeenCalledWith("/api/admin/health/audit-feed?range=7d&sensitive=1");
  });

  it("never shows a failed read as no changes", async () => {
    get.mockResolvedValue({ success: false, error: "audit-feed failed", data: [], summary: { byAction: [], byResource: [] } });
    page(<ChangeHistory />);
    expect((await screen.findByRole("alert")).textContent).toContain("audit-feed failed");
    expect(screen.queryByText(/No changes/)).toBeNull();
  });
});
