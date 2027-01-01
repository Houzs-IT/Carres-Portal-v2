// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { api } from '../api/client';
import { KeptItemsCard } from './KeptItems';

vi.mock('../hooks/useDialog', () => ({ useDialog: () => ({ confirm: async () => true }) }));
let access = 'edit';
vi.mock('../auth/AuthContext', () => ({ useAuth: () => ({ can: () => false, user: { page_access: { 'scm.transportation.drivers': access } } }) }));
vi.mock('../hooks/useToast', () => ({ useToast: () => ({ success: () => {}, error: () => {} }) }));

const item = { id: '2027-01-08T14:20:00.000Z-made-up', at: '2027-01-08T14:20:00.000Z', door: 'customer-answer', why: 'No sales order was found.', lines: [{ label: 'ref', value: 'ZZTEST-1' }] };
const show = (rows: unknown[]) => {
  vi.spyOn(api, 'get').mockResolvedValue({ rows });
  return render(<QueryClientProvider client={new QueryClient()}><KeptItemsCard /></QueryClientProvider>);
};
beforeEach(() => { vi.restoreAllMocks(); access = 'edit'; });
afterEach(cleanup);

test('shows nothing in normal use', async () => {
  const { container } = show([]);
  await waitFor(() => expect(api.get).toHaveBeenCalled());
  expect(container.innerHTML).toBe('');
});

test('someone who may not change Delivery Planning never asks', () => {
  access = 'view';
  show([item]);
  expect(api.get).not.toHaveBeenCalled();
});

test('says what came, when and why, and settles it', async () => {
  const post = vi.spyOn(api, 'post').mockResolvedValue({ ok: true });
  show([item]);
  expect(await screen.findByText(/Fri 8 Jan, 10:20 pm/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Show' }));
  expect(screen.getByText('ZZTEST-1')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  await waitFor(() => expect(post).toHaveBeenCalledWith(`/api/carres/kept-items/${item.id}/again`, {}));
  await waitFor(() => expect(screen.getByRole('button', { name: 'Done' })).toHaveProperty('disabled', false));
  fireEvent.click(screen.getByRole('button', { name: 'Done' }));
  await waitFor(() => expect(post).toHaveBeenCalledWith(`/api/carres/kept-items/${item.id}/settled`, {}));
});
