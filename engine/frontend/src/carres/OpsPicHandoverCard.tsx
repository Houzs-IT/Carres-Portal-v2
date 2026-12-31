/* Carres only: Team › Directory › a member › Hand over orders (owner Jess, 21-22 Dec 2026). When an Operation person
   leaves, every order they still follow as Operations PIC moves to one person in one step; the history keeps who did
   what. Shown only while the member still follows orders. Disable account asks for this first (TeamMemberProfile). */
import { useState, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { authedFetch } from "../vendor/scm/lib/authed-fetch";
import { useOpsPicMutations, useOpsPicSettings } from "./opsPic";

export const useOpsPicOpenCount = (staffId: string | null) => useQuery({
  queryKey: ["ops-pic-open", staffId ?? ""],
  queryFn: () => authedFetch<{ open: number }>(`/ops-pic/open-count/${staffId}`).then((r) => r.open),
  enabled: !!staffId,
  staleTime: 30_000,
});

export function OpsPicHandoverCard({ staffId, Eyebrow }: { staffId: string | null; Eyebrow: (p: { children: string }) => ReactNode }) {
  const { data: open, refetch } = useOpsPicOpenCount(staffId);
  const { data: settings } = useOpsPicSettings();
  const { handover } = useOpsPicMutations();
  const [to, setTo] = useState("");
  const [moved, setMoved] = useState<number | null>(null);
  if (!staffId || !settings?.canManage || (!open && moved == null)) return null;
  const people = settings.people.filter((p) => p.staffId !== staffId);
  return (
    <div className="rounded-lg border border-border bg-surface shadow-stone">
      <div className="border-b border-border-subtle px-5 py-3">
        <Eyebrow>Hand over orders</Eyebrow>
      </div>
      <div className="flex flex-col gap-3 p-5">
        {moved != null ? (
          <div className="text-[13px] text-ink">{moved} {moved === 1 ? "order" : "orders"} moved.</div>
        ) : (
          <>
            <div>
              <div className="text-[11.5px] text-ink-muted">Move all {open} open {open === 1 ? "order" : "orders"} to</div>
              <select className="mt-1 w-full rounded-md border border-border bg-surface px-3 py-2 text-[13px] text-ink"
                value={to} onChange={(e) => setTo(e.target.value)}>
                <option value="">Pick a person</option>
                {people.map((p) => <option key={p.staffId} value={p.staffId}>{p.name}</option>)}
              </select>
            </div>
            <div>
              <button type="button" className="h-8 rounded-md bg-ink px-4 text-[12.5px] font-semibold text-surface disabled:opacity-50"
                disabled={!to || handover.isPending}
                onClick={() => handover.mutate({ fromStaffId: staffId, toStaffId: to, reason: "Left Carres" }, {
                  onSuccess: (r) => { setMoved(r.moved); void refetch(); },
                })}>
                Move orders
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
