// Carres: the order facts Delivery Planning needs that live on the Sales Order list, read once for
// every open order: Stock ETA (the date the LAST missing line lands, so the whole order is in KLG), the Customer and
// Carres parts of the note, and the item categories (storage group). Plus each order's Operations PIC.
// The Sales Order list is read in pages of 100 (its server limit).
import { useQueries } from '@tanstack/react-query';
import { authedFetch } from '../vendor/scm/lib/authed-fetch';
import { soFullStockEta, splitCarresNote } from './soWorkView';
import { useOpsPicNames } from './opsPic';

export type SoExtras = { stockEta: string | null; nextPo: string | null; customerNote: string; carresNote: string; categories: string[] };

const PAGE = 100;
const PAGES = 5; // up to 500 open orders

export function useSoExtrasByDoc(enabled = true) {
  const pages = useQueries({
    queries: Array.from({ length: PAGES }, (_, i) => ({
      queryKey: ['carres-so-extras', i + 1],
      enabled,
      staleTime: 60_000,
      queryFn: ({ signal }: { signal: AbortSignal }) => {
        const usp = new URLSearchParams({ page: String(i + 1), pageSize: String(PAGE), status: 'all' });
        usp.append('f', JSON.stringify({ field: 'processingDate', op: 'after', value: '2000-01-01' }));
        return authedFetch<{ salesOrders: Array<Record<string, any>>; total: number }>(`/mfg-sales-orders?${usp.toString()}`, { signal });
      },
    })),
  });
  const byDoc: Record<string, SoExtras> = {};
  for (const p of pages) {
    for (const r of p.data?.salesOrders ?? []) {
      const next = soFullStockEta(r.lines); // all goods in, not only the first PO
      const note = splitCarresNote(r.note ?? r.remark ?? r.remarks ?? null);
      byDoc[r.doc_no] = {
        stockEta: next?.date ?? null,
        nextPo: next?.po ?? null,
        customerNote: note.customer,
        carresNote: note.carres,
        categories: (r.lines ?? []).map((l: Record<string, any>) => l.item_group ?? l.category ?? '').filter(Boolean),
      };
    }
  }
  const total = pages[0]?.data?.total ?? 0;
  const loaded = pages.filter((p) => p.data).length;
  const opsPicName = useOpsPicNames(Object.keys(byDoc));
  return { byDoc, opsPicName, isLoading: pages[0]?.isLoading ?? false, complete: loaded * PAGE >= total || loaded === PAGES };
}
