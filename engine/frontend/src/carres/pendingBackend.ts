// Carres only. A write whose backend is specified in docs/carres/IT-BACKEND-PACKAGE.md but may not be deployed yet.
// The screen, form and button are real; the call goes to the endpoint the package names. While IT has not deployed it
// the server answers 404/405, and the person is told plainly that NOTHING was saved and which backend item it waits
// for — never a fake success.
import { authedFetch } from '../vendor/scm/lib/authed-fetch';

export class NotDeployedYet extends Error {
  constructor(public readonly item: string) {
    super(`Not saved. This needs the IT backend item ${item}, which is not live yet. Nothing was changed.`);
    this.name = 'NotDeployedYet';
  }
}

export async function carresWrite<T = unknown>(path: string, body: unknown, item: string, method: 'POST' | 'PATCH' = 'POST'): Promise<T> {
  try {
    return await authedFetch<T>(path, { method, body: JSON.stringify(body) });
  } catch (e) {
    const status = (e as { status?: number } | null)?.status;
    if (status === 404 || status === 405 || status === 501) throw new NotDeployedYet(item);
    throw e;
  }
}
