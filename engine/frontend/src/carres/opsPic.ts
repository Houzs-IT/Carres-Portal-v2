/* Carres only: the Operations PIC — the Operation person who follows a Sales Order (owner Jess, 21-22 Dec 2026;
   CARRES Operations Handbook 24 Dec 2026). The backend is engine/backend/src/scm/routes/ops-pic.ts. The word on every
   screen is "Operations PIC" (Handbook); "Salesperson" stays the person who sold it. */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authedFetch } from "../vendor/scm/lib/authed-fetch";

export const OPS_PIC_LABEL = "Operations PIC";

export type OpsPicPerson = { staffId: string; name: string; share: number; openOrders: number };
export type OpsPicLeave = { id: string; staffId: string; name: string | null; date: string };
export type OpsPicDuty = { month: string; poStaffId: string | null; grnStaffId: string | null; filledBySystem: boolean };
export type OpsPicSettings = {
  canManage: boolean;
  urgentDays: number;
  people: OpsPicPerson[];
  leave: OpsPicLeave[];
  duty: OpsPicDuty[];
};

export const useOpsPicSettings = () => useQuery({
  queryKey: ["ops-pic-settings"],
  queryFn: () => authedFetch<OpsPicSettings>("/ops-pic/settings"),
  staleTime: 60_000,
});

/** Each order's Operations PIC (staff id), for the orders on the page. */
export const useOpsPicByDocs = (docNos: string[]) => useQuery({
  queryKey: ["ops-pic-by-docs", docNos.join(",")],
  queryFn: () => authedFetch<{ pic: Record<string, string | null> }>(
    `/ops-pic/by-docs?docNos=${encodeURIComponent(docNos.join(","))}`).then((r) => r.pic ?? {}),
  enabled: docNos.length > 0,
  staleTime: 30_000,
});

/** Who a new order will go to, so the New Sales Order form shows the same person the save stamps. */
export const useOpsPicSuggest = (custEta: string | null) => useQuery({
  queryKey: ["ops-pic-suggest", custEta ?? ""],
  queryFn: () => authedFetch<{ staffId: string | null }>(
    `/ops-pic/suggest${custEta ? `?custEta=${custEta}` : ""}`).then((r) => r.staffId),
  staleTime: 30_000,
});

export function useOpsPicMutations() {
  const qc = useQueryClient();
  const done = () => {
    void qc.invalidateQueries({ queryKey: ["ops-pic-settings"] });
    void qc.invalidateQueries({ queryKey: ["ops-pic-by-docs"] });
  };
  const post = <T,>(path: string, body: unknown, method = "POST") =>
    authedFetch<T>(path, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return {
    saveSettings: useMutation({
      mutationFn: (b: { urgentDays: number; shares: { staffId: string; share: number }[];
        duty: { month: string; poStaffId: string | null; grnStaffId: string | null }[] }) =>
        post<{ ok: true }>("/ops-pic/settings", b, "PUT"),
      onSuccess: done,
    }),
    addLeave: useMutation({ mutationFn: (b: { staffId: string; date: string }) => post("/ops-pic/leave", b), onSuccess: done }),
    removeLeave: useMutation({
      mutationFn: (id: string) => authedFetch(`/ops-pic/leave/${id}`, { method: "DELETE" }), onSuccess: done,
    }),
    setPic: useMutation({
      mutationFn: (b: { docNo: string; staffId: string; reason?: string }) => post("/ops-pic/set", b), onSuccess: done,
    }),
    handover: useMutation({
      mutationFn: (b: { fromStaffId: string; toStaffId: string; reason?: string }) =>
        post<{ ok: true; moved: number }>("/ops-pic/handover", b),
      onSuccess: done,
    }),
  };
}
