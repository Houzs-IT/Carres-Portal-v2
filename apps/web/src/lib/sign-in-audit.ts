import { resolveApiBase } from "./api-base";

/* The browser signs in and out with Supabase directly, so two moments reach no server on their own (0783):
 * a refused password, and a sign-out. These tell the API, which writes them on the audit trail. A sign-in that
 * works is recorded by the database's own sign-in hook. Neither call may slow or stop the person: errors are
 * swallowed and nothing is awaited by the caller. */

const baseUrl = resolveApiBase(import.meta.env);

export function reportSignInRefused(email: string): void {
  try {
    void fetch(`${baseUrl}/public/sign-in-failed`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // Reporting never blocks the sign-in page.
  }
}

export function reportSignOut(accessToken: string | undefined): void {
  if (!accessToken) return;
  try {
    void fetch(`${baseUrl}/api/audit-trail/sign-out`, {
      method: "POST",
      headers: { Authorization: `Bearer ${accessToken}` },
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // Reporting never blocks the sign-out.
  }
}

/** A refused email and password, not a network failure or a disabled sign-in. */
export function isRefusedPassword(error: { status?: number; code?: string } | null): boolean {
  return !!error && (error.code === "invalid_credentials" || error.status === 400);
}
