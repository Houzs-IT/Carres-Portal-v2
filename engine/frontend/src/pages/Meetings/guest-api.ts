import { correlatedFetch } from "../../lib/requestCorrelation"; // Carres: the app's fetch, with a request id

// PUBLIC_CALL: how this ERP reaches the hub's guest routes (backend routes/meetings.ts publicMeetings). Carres: the
// screens and the API are different sites outside production, so the API's address comes first.
const apiBase = (): string => (import.meta.env.VITE_API_URL as string) || (import.meta.env.PROD ? "" : "https://autocount-sync-api.houzs-erp.workers.dev");

export async function callGuestApi<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await correlatedFetch(`${apiBase()}/api/public/meetings${path}`, { ...init, headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) } });
  let body: (T & { error?: string }) | null = null;
  try {
    body = (await response.json()) as T & { error?: string };
  } catch {
    // Not JSON (a gateway page): a failure, never an empty result.
  }
  if (!response.ok || !body) throw new Error(body?.error ?? "Something went wrong. Please try again.");
  return body;
}
