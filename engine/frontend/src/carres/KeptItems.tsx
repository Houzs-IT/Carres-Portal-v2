// Carres only (not part of Houzs's code). On Delivery Planning: what other systems sent during a maintenance and the
// system could not put in afterwards (backend carres/upgrade/). Shows nothing when there is none.
import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';
import { useAuth } from '../auth/AuthContext';
import { Button } from '../components/Button';
import { useDialog } from '../hooks/useDialog';
import { useToast } from '../hooks/useToast';
import { ACCESS_RANK } from '../types';
import { spoken } from './systemUpgrade/words';

type KeptItem = { id: string; at: string; door: string; why: string; lines: { label: string; value: string }[] };

const FROM: Record<string, string> = {
  'customer-answer': "A customer's answer",
  'service-form': 'A service request form',
  'delivery-sheet': 'Dates from the delivery sheet',
  'supplier-dates': "A supplier's date",
  'service-dates': 'Visit dates for service cases',
};

const cameIn = (at: string) => { const { day, time } = spoken(Date.parse(at)); return `${day}, ${time}`; };

const KEY = ['carres', 'kept-items'];

export function KeptItemsCard() {
  // Who may not settle a line (a driver, for one) never asks: the server would refuse every time.
  const { user, can } = useAuth();
  const mayEdit = can('*') || ACCESS_RANK[user?.page_access?.['scm.transportation.drivers'] ?? 'none'] >= ACCESS_RANK.edit;
  const { data } = useQuery({ queryKey: KEY, enabled: mayEdit, queryFn: () => api.get<{ rows: KeptItem[] }>('/api/carres/kept-items').then((r) => r.rows), refetchInterval: 5 * 60_000 });
  return data?.length ? <KeptItems rows={data} /> : null;
}

function KeptItems({ rows }: { rows: KeptItem[] }) {
  const qc = useQueryClient();
  const toast = useToast();
  const dialog = useDialog();
  const [open, setOpen] = useState<string | null>(null);
  const settle = useMutation({
    mutationFn: ({ id, how }: { id: string; how: 'again' | 'settled' }) => api.post(`/api/carres/kept-items/${id}/${how}`, {}),
    onSuccess: (_r, { how }) => toast.success(how === 'again' ? 'It will be tried again within 5 minutes.' : 'Taken off the list.'),
    onError: (e: Error) => toast.error(e.message),
    onSettled: () => void qc.invalidateQueries({ queryKey: KEY }),
  });
  const done = async (id: string) => {
    if (await dialog.confirm({ title: 'Have you entered this yourself?', message: 'It comes off the list and is not tried again.', confirmLabel: 'Yes, done' })) settle.mutate({ id, how: 'settled' });
  };
  return (
    <section aria-label="Came in during maintenance" className="mb-3 rounded-lg border border-border bg-surface p-4">
      <h2 className="text-sm font-semibold text-ink">Came in during maintenance · {rows.length}</h2>
      <p className="mt-1 text-xs text-ink-muted">The system could not save these. Try again, or enter them yourself and press Done.</p>
      <ul className="mt-3 grid gap-3">
        {rows.map((r) => (
          <li key={r.id} className="border-t border-border pt-3 text-sm text-ink [overflow-wrap:anywhere]">
            <div><strong className="font-semibold">{FROM[r.door] ?? r.door}</strong> · {cameIn(r.at)}</div>
            <div className="text-xs text-ink-muted">{r.why}</div>
            {open === r.id && (
              <dl className="mt-2 grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-4 gap-y-1 text-xs">
                {r.lines.map((l, i) => <div key={i} className="contents"><dt className="text-ink-muted">{l.label}</dt><dd>{l.value}</dd></div>)}
              </dl>
            )}
            <div className="mt-2 flex flex-wrap gap-2">
              <Button variant="secondary" aria-expanded={open === r.id} onClick={() => setOpen(open === r.id ? null : r.id)}>{open === r.id ? 'Hide' : 'Show'}</Button>
              <Button variant="secondary" disabled={settle.isPending} onClick={() => settle.mutate({ id: r.id, how: 'again' })}>Try again</Button>
              <Button variant="secondary" disabled={settle.isPending} onClick={() => void done(r.id)}>Done</Button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
