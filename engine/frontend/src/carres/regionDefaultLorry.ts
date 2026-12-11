// Carres: a delivery region's default lorry (owner, 11 Dec 2026). The server writes it, with the lorry's usual driver
// and helper, onto every order in the region that has no crew yet (backend/src/carres/region-default-lorry.ts).
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authedFetch } from '../vendor/scm/lib/authed-fetch';
import { writeFailed } from '../vendor/scm/lib/mutation-error';

export type RegionDefaultLorry = { regionCode: string; lorryId: string; plate: string | null };

const KEY = ['carres', 'region-default-lorries'] as const;

export function useRegionDefaultLorries() {
  return useQuery({
    queryKey: KEY,
    queryFn: () => authedFetch<{ rows: RegionDefaultLorry[] }>('/delivery-planning-regions/default-lorries').then((r) => r.rows),
    staleTime: 30_000,
  });
}

/** Set (or with null, remove) a region's default lorry. The answer says how many orders took it. */
export function useSetRegionDefaultLorry() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ code, lorryId }: { code: string; lorryId: string | null }) =>
      authedFetch<{ ok: true; filled: number; moved?: number }>(`/delivery-planning-regions/default-lorries/${encodeURIComponent(code)}`, {
        method: 'PUT', body: JSON.stringify({ lorryId }),
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: KEY });
      // The board shows the planned crew; let it read the new lorries.
      void qc.invalidateQueries({ queryKey: ['delivery-planning'] });
    },
    onError: writeFailed,
  });
}

/** What a save did, in one sentence for the person who pressed it. */
export function defaultLorrySavedText(plate: string | null, r: { filled: number; moved?: number }): string {
  if (!plate) return 'Default lorry removed. Orders keep the lorry they already have.';
  const n = r.filled + (r.moved ?? 0);
  return n === 0
    ? `Default lorry set to ${plate}. No order needed it right now; new orders take it.`
    : `Default lorry set to ${plate}. ${n} ${n === 1 ? 'order' : 'orders'} now ${n === 1 ? 'has' : 'have'} it; new orders take it too.`;
}
