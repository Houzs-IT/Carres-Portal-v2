// ---------------------------------------------------------------------------
// Change History: who changed what, across accounts, roles, settings and sales orders
// (GET /api/admin/health/audit-feed). It was the audit feed of the System Health page. Change Log beside it
// answers a narrower question: which field of which document. IT pages only (ItPagesGuard + requireItPages).
// ---------------------------------------------------------------------------
import { RefreshCw, ShieldAlert } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { Button } from "../components/Button";
import { DashboardBreakdown } from "../components/Dashboard";
import { DataTable, type Column } from "../components/DataTable";
import { FilterPills } from "../components/FilterPills";
import { PageHeader } from "../components/Layout";
import { ListSkeleton } from "../components/Skeleton";
import { api } from "../api/client";
import { useQuery } from "../hooks/useQuery";
import { cn, relativeTime } from "../lib/utils";

type ChangeRow = {
  // Sales order rows arrive as "scm:<uuid>", the others as a number.
  id: number | string;
  created_at: string;
  actor_id: number | string | null;
  actor_email: string | null;
  action: string;
  entity_type: string | null;
  entity_id: string | null;
  summary: string | null;
};

type ChangeFeed = {
  success: boolean;
  error?: string;
  data: ChangeRow[];
  summary: {
    byAction: Array<{ action: string; n: number }>;
    byResource: Array<{ resource: string; n: number }>;
  };
};

const RANGES = [
  { value: "24h", label: "24 hours" },
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "90d", label: "90 days" },
] as const;
type Range = (typeof RANGES)[number]["value"];

const who = (r: ChangeRow) => r.actor_email || (r.actor_id ? `#${r.actor_id}` : "system");
const what = (r: ChangeRow) => r.summary || [r.entity_type, r.entity_id].filter(Boolean).join(" ");

const COLUMNS: Column<ChangeRow>[] = [
  {
    key: "when", label: "When", getValue: (r) => r.created_at,
    render: (r) => <span className="font-mono text-[10.5px] text-ink-muted" title={r.created_at}>{relativeTime(r.created_at)}</span>,
  },
  { key: "who", label: "Who", getValue: who, render: who },
  { key: "action", label: "Action", getValue: (r) => r.action, render: (r) => <span className="font-mono text-[10.5px] text-ink">{r.action}</span> },
  { key: "what", label: "What", getValue: what, render: what },
];

export function ChangeHistory() {
  const [params, setParams] = useSearchParams();
  const range: Range = RANGES.find((r) => r.value === params.get("range"))?.value ?? "24h";
  const sensitiveOnly = params.get("sensitive") === "1";
  const set = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const feed = useQuery<ChangeFeed>(
    "/api/admin/health/audit-feed?range=::",
    () => api.get(`/api/admin/health/audit-feed?range=${range}${sensitiveOnly ? "&sensitive=1" : ""}`),
    [range, sensitiveOnly],
  );
  const rows = feed.data?.data ?? [];
  const failed = feed.error ?? (feed.data?.success === false ? feed.data.error ?? "No answer" : null);
  const rangeLabel = RANGES.find((r) => r.value === range)!.label;

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="IT"
        title="Change History"
        description="Who changed what in accounts, roles, settings and sales orders. The newest 100 are listed. For the fields changed on one document, open Change Log."
        actions={
          <Button variant="secondary" icon={<RefreshCw size={14} className={feed.loading ? "animate-spin" : undefined} />} onClick={() => feed.reload()}>
            Refresh
          </Button>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        <FilterPills options={[...RANGES]} value={range} onChange={(v) => set("range", v === "24h" ? null : v)} />
        <button
          type="button"
          aria-pressed={sensitiveOnly}
          onClick={() => set("sensitive", sensitiveOnly ? null : "1")}
          className={cn(
            "inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-[11px] font-semibold transition-colors",
            sensitiveOnly
              ? "border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
              : "border-border bg-surface text-ink-secondary hover:border-accent/40 hover:text-accent",
          )}
        >
          <ShieldAlert size={12} aria-hidden /> Accounts, roles and finance settings only
        </button>
      </div>

      {failed && (
        <div role="alert" className="rounded-md border border-err/40 bg-err/5 p-3 text-[12px] text-err">
          The changes could not be loaded: {failed}
        </div>
      )}

      {feed.loading && rows.length === 0 ? (
        <ListSkeleton rows={6} />
      ) : rows.length === 0 ? (
        !failed && <div className="py-6 text-center text-[12px] text-ink-muted">No changes in the last {rangeLabel}.</div>
      ) : (
        <>
          <DataTable<ChangeRow> tableId="system-health-audit" exportName="change-history" exportXlsx columns={COLUMNS} rows={rows} getRowKey={(r) => r.id} />
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <DashboardBreakdown title="By action" items={(feed.data?.summary.byAction ?? []).map((a) => ({ label: a.action, count: a.n }))} />
            <DashboardBreakdown title="By what was changed" items={(feed.data?.summary.byResource ?? []).map((a) => ({ label: a.resource, count: a.n }))} />
          </div>
        </>
      )}
    </div>
  );
}
