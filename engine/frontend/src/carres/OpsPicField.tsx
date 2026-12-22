/* Carres only: the Operations PIC on a Sales Order's own page (owner Jess, 21-22 Dec 2026). Shows who follows the
   order; the Owner (scm.ops_pic.manage, Handbook "Only Jess can change the PIC") gets Change, which asks for the new
   person and a short reason. Every change is kept in the order's PIC history (routes/ops-pic.ts). */
import { useContext, useState, type ReactNode } from "react";
import { QueryClientContext } from "@tanstack/react-query";
import { useOpsPicByDocs, useOpsPicMutations, useOpsPicSettings, OPS_PIC_LABEL } from "./opsPic";
import { useStaffLookup } from "../hooks/useStaffLookup";

/** Renders nothing where no query client is mounted (some page tests render the order page bare). */
export function OpsPicField(props: { docNo: string; frame: (label: string, value: ReactNode, muted: boolean) => ReactNode }) {
  return useContext(QueryClientContext) ? <OpsPicFieldInner {...props} /> : null;
}

function OpsPicFieldInner({ docNo, frame }: {
  docNo: string;
  frame: (label: string, value: ReactNode, muted: boolean) => ReactNode;
}) {
  const { data: byDoc } = useOpsPicByDocs([docNo]);
  const { data: settings } = useOpsPicSettings();
  const { setPic } = useOpsPicMutations();
  const { nameOf } = useStaffLookup();
  const [open, setOpen] = useState(false);
  const [to, setTo] = useState("");
  const [reason, setReason] = useState("");
  const current = byDoc?.[docNo] ?? null;

  const value = (
    <span className="inline-flex items-center gap-2">
      <span>{current ? nameOf(null, current, "Not assigned") : "Not assigned"}</span>
      {settings?.canManage && !open && (
        <button type="button" className="text-[12.5px] font-normal text-primary underline" onClick={() => { setTo(current ?? ""); setOpen(true); }}>
          Change
        </button>
      )}
      {open && (
        <span className="inline-flex flex-wrap items-center gap-2">
          <select className="h-7 rounded border border-border px-2 text-[12.5px]" value={to} onChange={(e) => setTo(e.target.value)}>
            <option value="">Pick a person</option>
            {(settings?.people ?? []).map((p) => <option key={p.staffId} value={p.staffId}>{p.name}</option>)}
          </select>
          <input className="h-7 w-40 rounded border border-border px-2 text-[12.5px]" placeholder="Reason" value={reason}
            onChange={(e) => setReason(e.target.value)} />
          <button type="button" className="h-7 rounded bg-ink px-3 text-[12.5px] font-semibold text-surface disabled:opacity-50"
            disabled={!to || to === current || setPic.isPending}
            onClick={() => setPic.mutate({ docNo, staffId: to, reason: reason || undefined }, { onSuccess: () => setOpen(false) })}>
            Save
          </button>
          <button type="button" className="text-[12.5px] text-ink-muted underline" onClick={() => setOpen(false)}>Cancel</button>
        </span>
      )}
    </span>
  );
  return <>{frame(OPS_PIC_LABEL, value, !current)}</>;
}
