/**
 * Taking a new version without anybody pressing anything, and without losing
 * what they were doing. The portal carries the same rules in
 * apps/web/src/lib/auto-update.ts (two builds, two packages): change both.
 *
 * A newer version loads by itself only when the page is visible, this load is at
 * least MIN_LOAD_AGE_MS old, the person is not busy, and this version was not
 * already tried. Moments: another page is opened, the page comes back after
 * HIDDEN_RETURN_MS, or IDLE_MS pass without touch, key, scroll or typing.
 * Any doubt means busy.
 */
import { leaveGuardActive } from "./leaveGuard";
import { hasUnsavedWork } from "./unsavedWork";

export const HIDDEN_RETURN_MS = 2 * 60_000;
export const IDLE_MS = 10 * 60_000;
export const MIN_LOAD_AGE_MS = 2 * 60 * 60_000;
export const LATER_MS = 30 * 60_000;
export const SAVE_SETTLE_MS = 10_000;
export const IDLE_TICK_MS = 15_000;
export const TRIED_KEY = "carres:version-tried";

const holds = new Set<symbol>();
const touched = new Set<Element>();
let pageDirty = false;
let saving = 0;
let savedAt = 0;
let activeAt = Date.now();

/** A screen says it holds something a reload would lose (kept in memory only). */
export function holdBusy(): () => void {
  const token = Symbol("busy");
  holds.add(token);
  return () => {
    holds.delete(token);
  };
}

/** A save or upload is on its way; call the result when it has answered.
 *  Counted where every API call passes (lib/requestCorrelation). */
export function trackSave(): () => void {
  saving += 1;
  return () => {
    saving = Math.max(0, saving - 1);
    savedAt = Date.now();
  };
}

const FIELD = 'input:not([type="button"]):not([type="submit"]):not([type="reset"]), textarea, select, [contenteditable]:not([contenteditable="false"])';
const CHOICE = '[role="checkbox"], [role="switch"], [role="radio"], [role="option"], [role="menuitemcheckbox"], [role="menuitemradio"], [aria-pressed], .rdp-root button';
const DIALOG = '[role="dialog"], [role="alertdialog"], [aria-modal="true"], dialog[open]';

const elementOf = (event: Event): Element | null => (event.target instanceof Element ? event.target : null);

/** Watch typing, choices, signatures and the last interaction.
 *  Install once, before the app renders. Returns a disposer (tests). */
export function installBusyWatch(): () => void {
  activeAt = Date.now();
  const active = () => {
    activeAt = Date.now();
  };
  const typed = (event: Event) => {
    active();
    const el = elementOf(event);
    if (!el) return;
    touched.add(el);
    pageDirty = true;
  };
  const chose = (event: Event) => {
    if (event instanceof KeyboardEvent && event.key !== "Enter" && event.key !== " ") return;
    if (elementOf(event)?.closest(CHOICE)) pageDirty = true;
  };
  const pressed = (event: Event) => {
    active();
    const el = elementOf(event);
    if (el?.tagName === "CANVAS") touched.add(el);
  };
  const listeners: Array<[string, (event: Event) => void]> = [
    ["input", typed],
    ["change", typed],
    ["drop", typed],
    ["pointerdown", pressed],
    ["pointerup", chose],
    ["keydown", chose],
    ["keydown", active],
    ["wheel", active],
    ["scroll", active],
    ["touchstart", active],
  ];
  for (const [type, fn] of listeners) document.addEventListener(type, fn, { capture: true, passive: true });

  return () => {
    for (const [type, fn] of listeners) document.removeEventListener(type, fn, { capture: true });
    holds.clear();
    touched.clear();
    pageDirty = false;
    saving = 0;
    savedAt = 0;
  };
}

function typedFieldOnScreen(): boolean {
  for (const el of touched) {
    if (el.isConnected) return true;
    touched.delete(el);
  }
  return false;
}

/** Something another part of the screen would lose: a declared unsaved form or a
 *  typed field still on screen. Asked before a missing-file recovery reloads. */
export function workOnScreen(): boolean {
  return leaveGuardActive() || hasUnsavedWork({ pathname: "", search: "" }) || typedFieldOnScreen();
}

export function isBusy(): boolean {
  // The repository's own registries: unsaved holders, editor addresses, the leave guard.
  if (leaveGuardActive() || hasUnsavedWork(window.location)) return true;
  if (holds.size > 0 || saving > 0 || Date.now() - savedAt < SAVE_SETTLE_MS || pageDirty) return true;
  if (typedFieldOnScreen()) return true;
  if (document.activeElement?.matches(FIELD)) return true;
  // A frame is another site we cannot look into; a video is a camera or a playback.
  if (document.querySelector("iframe, video")) return true;
  return [...document.querySelectorAll(DIALOG)].some((el) => !el.closest('[hidden], [aria-hidden="true"], [inert]'));
}

export function loadIsOldEnough(): boolean {
  return Date.now() - performance.timeOrigin >= MIN_LOAD_AGE_MS;
}

/** The version this tab already reloaded for and still does not have. */
export function alreadyTried(version: string): boolean {
  try {
    return sessionStorage.getItem(TRIED_KEY) === version;
  } catch {
    return true; // Nothing can be remembered, so never reload by itself.
  }
}

function rememberTry(version: string): boolean {
  if (alreadyTried(version)) return false;
  try {
    sessionStorage.setItem(TRIED_KEY, version);
    return true;
  } catch {
    return false;
  }
}

export type AutoUpdate = {
  /** The served version when it differs from the running one, else null. */
  setLatest: (version: string | null) => void;
  /** The person opened another page. */
  pageChanged: () => void;
  dispose: () => void;
};

export function startAutoUpdate(reload: () => void): AutoUpdate {
  let latest: string | null = null;
  let hiddenAt: number | null = document.visibilityState === "hidden" ? Date.now() : null;
  let returnedAt = 0;
  let done = false;

  const apply = () => {
    if (done || !latest || document.visibilityState !== "visible") return;
    if (!loadIsOldEnough() || isBusy() || !rememberTry(latest)) return;
    done = true;
    reload();
  };
  const onVisibility = () => {
    if (document.visibilityState === "hidden") {
      hiddenAt = Date.now();
      return;
    }
    const away = hiddenAt === null ? 0 : Date.now() - hiddenAt;
    hiddenAt = null;
    // Coming back is not itself a touch: the idle clock keeps running.
    if (away < HIDDEN_RETURN_MS) return;
    returnedAt = Date.now();
    apply();
  };
  document.addEventListener("visibilitychange", onVisibility);
  const idle = window.setInterval(() => {
    if (Date.now() - activeAt >= IDLE_MS) apply();
  }, IDLE_TICK_MS);
  let pending: number | undefined;

  return {
    setLatest(version) {
      latest = version;
      // The check that the return started answers a moment later.
      if (Date.now() - returnedAt < SAVE_SETTLE_MS) {
        returnedAt = 0;
        apply();
      }
    },
    pageChanged() {
      pageDirty = false;
      // After the new page has drawn, so its own fields and dialogs count.
      window.clearTimeout(pending);
      pending = window.setTimeout(apply, 0);
    },
    dispose() {
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearInterval(idle);
      window.clearTimeout(pending);
    },
  };
}
