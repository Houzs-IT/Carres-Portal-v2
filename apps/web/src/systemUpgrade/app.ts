// What the maintenance screens need to know of this app (the portal and the POS).
import { baseUrl } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { cachedEngineSession } from "@/lib/engine-session";

export const API_BASE = baseUrl;
/** Asked without anyone pressing anything, and safe to ask again: it waits behind the cover like a read. */
export const REPEATABLE = /\/api\/operation\/scm-engine\/session$/;

export const isSignedIn = (): boolean => useAuth.getState().session !== null;

/** The line days ahead is for the office. The POS faces a customer, and the other pages are opened from a link. */
export const noticeAllowed = (): boolean => isSignedIn() && /^\/(operation|principal|finance|bd|me|connect-ai)(\/|$)/.test(window.location.pathname);

/** The address of the engine's screens, when this page shows them. */
export function engineOrigin(): string | null {
  try { return new URL(cachedEngineSession()?.site ?? "").origin; } catch { return null; }
}
