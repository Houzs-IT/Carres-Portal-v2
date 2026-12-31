// Carres only (not part of Houzs's code): running inside the Carres portal.
//
// The portal shows these screens in a frame and signs the person in on their behalf: the session arrives in the
// address fragment (never sent to a server) and is removed from the address at once. On a computer, inside the frame
// this app draws no menu or top bar of its own: the portal's sidebar picks the page (followCarresMenu) and its header
// is on screen. On a phone the portal steps aside and Houzs's phone app (mobile/MobileApp.tsx) fills the frame with
// its own bottom tabs and Menu, as in Houzs (carresPhone; owner 14 Nov 2026).
import { tokenStore, passStore } from "../api/client";
import { busyFor } from "../lib/autoUpdate";
import { runBeforeManualReload } from "../lib/beforeManualReload";
import "./embed.css";

export const CARRES_EMBEDDED: boolean = (() => {
  try { return window.self !== window.top; } catch { return true; }
})();

// Layout.tsx skips the top bars when embedded; embed.css keys off this class.
if (CARRES_EMBEDDED) document.documentElement.classList.add("carres-embedded");

/** Where the portal's phone flag is kept for this tab, so a reload inside the frame keeps the phone app. */
const PHONE_KEY = "carres:phone";

/** The portal draws its phone shell (below 768px) and asks for Houzs's phone app in the frame: true. Otherwise
 *  null, and this app picks as Houzs does (auth/AuthGate.tsx mobileShellEnabled, mobile/useIsMobile.ts). */
export function carresPhone(): boolean | null {
  if (!CARRES_EMBEDDED) return null;
  try { return sessionStorage.getItem(PHONE_KEY) === "1" ? true : null; } catch { return null; }
}

/** Takes the hand-over from the address fragment: #carres=<base64url of {t, sp?, p, m?}>. */
export function consumeCarresSignIn(): void {
  const m = /^#carres=([A-Za-z0-9_-]+)$/.exec(window.location.hash);
  if (!m) return;
  let path = "/";
  try {
    const { t, sp, p, m: phone } = JSON.parse(atob(m[1].replace(/-/g, "+").replace(/_/g, "/"))) as { t?: string; sp?: string; p?: string; m?: number };
    // `m: 1` = the portal shows its phone shell: Houzs's phone app fills the frame. Every hand-over restates it.
    try { if (phone === 1) sessionStorage.setItem(PHONE_KEY, "1"); else sessionStorage.removeItem(PHONE_KEY); } catch { /* private mode */ }
    // Session storage only: the portal hands over its session for this tab on every visit
    // (apps/web/src/lib/engine-session.ts), and a new one when this app reports it refused (carres/ready.ts).
    if (t) tokenStore.set(t, false);
    if (t && sp) passStore.set(sp, false);
    if (typeof p === "string" && p.startsWith("/") && !p.startsWith("//")) path = p;
  } catch { /* a broken hand-over just opens the sign-in screen */ }
  window.history.replaceState(null, "", path);
}

/** Pages allowed to steer the frame: the portal, its pr-N previews, and local dev. */
const PORTAL = /^(https:\/\/([a-z0-9-]+\.)?carres-portal\.pages\.dev|https:\/\/erp\.carresofficial\.com|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)$/;

/** The portal's menu picks the page: { type: "carres:navigate", path } moves this app without reloading it. */
export function followCarresMenu(): void {
  if (!CARRES_EMBEDDED) return;
  window.addEventListener("message", (e: MessageEvent) => {
    const d = e.data as { type?: string; path?: unknown } | null;
    if (!PORTAL.test(e.origin) || d?.type !== "carres:navigate") return;
    if (typeof d.path !== "string" || !d.path.startsWith("/") || d.path.startsWith("//")) return;
    window.history.pushState(null, "", d.path);
    window.dispatchEvent(new PopStateEvent("popstate"));
  });
}

/** The portal cannot see inside this frame, so before it loads a newer version of itself it asks
 *  { type: "carres:busy?", id, moment }; the answer is { type: "carres:busy", id, busy } (lib/autoUpdate
 *  busyFor). No answer counts as busy there. */
export function answerCarresBusy(): void {
  if (!CARRES_EMBEDDED) return;
  window.addEventListener("message", (e: MessageEvent) => {
    const d = e.data as { type?: string; id?: unknown; moment?: unknown } | null;
    if (!PORTAL.test(e.origin) || e.source !== window.parent || d?.type !== "carres:busy?") return;
    const busy = busyFor(d.moment);
    // The portal may now reload around this frame: note the phone screen to come back to (mobile/reloadResume).
    if (!busy) runBeforeManualReload();
    window.parent.postMessage({ type: "carres:busy", id: d.id, busy }, e.origin);
  });
}

/** The portal shows which page the frame is on: every move inside this app (a link, a button, Back) is told
 *  to the portal as { type: "carres:location", path }, so its menu lights the right row and its address can
 *  reopen the same page after a refresh. Sent only to the portal that framed this app (the referrer, if it
 *  is an allowed portal address). */
export function reportCarresLocation(): void {
  if (!CARRES_EMBEDDED) return;
  let portal: string | null = null;
  try { portal = document.referrer ? new URL(document.referrer).origin : null; } catch { portal = null; }
  if (!portal || !PORTAL.test(portal)) return;
  const target = portal;
  let last = "";
  const send = () => {
    const path = window.location.pathname + window.location.search;
    if (path === last) return;
    last = path;
    window.parent.postMessage({ type: "carres:location", path }, target);
  };
  for (const name of ["pushState", "replaceState"] as const) {
    const original = window.history[name].bind(window.history);
    window.history[name] = ((...args: Parameters<History["pushState"]>) => {
      original(...args);
      queueMicrotask(send);
    }) as History["pushState"];
  }
  window.addEventListener("popstate", send);
  send();
}

/** The portal that framed this app (the referrer, if it is an allowed portal address); null otherwise. */
export function carresPortalOrigin(): string | null {
  if (!CARRES_EMBEDDED) return null;
  try {
    const origin = document.referrer ? new URL(document.referrer).origin : null;
    return origin && PORTAL.test(origin) ? origin : null;
  } catch { return null; }
}

/** Houzs's phone app asks the portal to open its menu (the Carres rows: Workspace, Leave, Subscription...). */
export function openCarresPortalMenu(): void {
  const origin = carresPortalOrigin();
  if (origin) window.parent.postMessage({ type: "carres:menu" }, origin);
}
