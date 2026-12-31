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
 *
 * The last two moments also wait when the person has done anything on this
 * screen besides scrolling, moving or following a link: no list of "unsaved"
 * things is complete. Only a new address or clearTouched() forgets that.
 */
import { leaveGuardActive } from "./leaveGuard";
import { hasUnsavedWork } from "./unsavedWork";

export const HIDDEN_RETURN_MS = 2 * 60_000;
export const IDLE_MS = 10 * 60_000;
export const MIN_LOAD_AGE_MS = 2 * 60 * 60_000;
export const LATER_MS = 30 * 60_000;
export const SAVE_SETTLE_MS = 10_000;
/** A save still unanswered after this long is no longer waited for. Longer than
 *  a big upload on a weak phone line. */
export const SAVE_LIMIT_MS = 30 * 60_000;
export const IDLE_TICK_MS = 15_000;
export const TRIED_KEY = "carres:version-tried";

const holds = new Set<symbol>();
const screenHolds = new Set<symbol>();
const touched = new Set<Element>();
let screenTouched = false;
let saving = 0;
let savedAt = 0;
let activeAt = Date.now();

/** A screen says it holds something a reload would lose (kept in memory only). */
export function holdBusy(): () => void {
  return hold(holds);
}

/** The screen on show is kept in memory only, so no version loads by itself over
 *  it. Nothing on it would be lost: Refresh now and a missing page file go ahead. */
export function holdScreen(): () => void {
  return hold(screenHolds);
}

function hold(set: Set<symbol>): () => void {
  const token = Symbol("busy");
  set.add(token);
  return () => {
    set.delete(token);
  };
}

/** A save or upload is on its way; call the result when it has answered.
 *  Counted where every API call passes (lib/requestCorrelation). */
export function trackSave(): () => void {
  let open = true;
  saving += 1;
  const answered = () => {
    if (!open) return;
    open = false;
    clearTimeout(limit);
    saving = Math.max(0, saving - 1);
    savedAt = Date.now();
  };
  const limit = setTimeout(answered, SAVE_LIMIT_MS);
  return answered;
}

/** The screen changed in memory, with the address unchanged (the phone app).
 *  A field still on screen with something in it stays protected. */
export function clearTouched(): void {
  screenTouched = false;
  for (const el of touched) if (!el.isConnected || isEmptyField(el)) touched.delete(el);
}

function isEmptyField(el: Element): boolean {
  if (el instanceof HTMLTextAreaElement) return el.value === "";
  if (!(el instanceof HTMLInputElement)) return false;
  if (el.type === "file") return !el.files?.length;
  return el.type !== "checkbox" && el.type !== "radio" && el.value === "";
}

const FIELD = 'input:not([type="button"]):not([type="submit"]):not([type="reset"]), textarea, select, [contenteditable]:not([contenteditable="false"])';
const DIALOG = '[role="dialog"], [role="alertdialog"], [aria-modal="true"], dialog[open]';

// Keys that only move around or scroll.
const MOVING_KEYS = new Set(["Tab", "Escape", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "PageUp", "PageDown", "Home", "End", "Shift", "Control", "Alt", "Meta"]);
// Following a link, or pressing the version bar itself, is not work on the screen.
const NOT_WORK = "a[href], [data-version-bar]";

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
    screenTouched = true;
  };
  const did = (event: Event) => {
    active();
    if (event instanceof KeyboardEvent && MOVING_KEYS.has(event.key)) return;
    if (elementOf(event)?.closest(NOT_WORK)) return;
    screenTouched = true;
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
    ["drop", did],
    ["paste", did],
    ["click", did],
    // A drag or a swipe ends without a click; a scroll ends in pointercancel.
    ["pointerup", did],
    ["keydown", did],
    ["pointerdown", pressed],
    ["wheel", active],
    ["scroll", active],
    ["touchstart", active],
  ];
  for (const [type, fn] of listeners) document.addEventListener(type, fn, { capture: true, passive: true });

  return () => {
    for (const [type, fn] of listeners) document.removeEventListener(type, fn, { capture: true });
    holds.clear();
    screenHolds.clear();
    touched.clear();
    screenTouched = false;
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

/** Something a reload would really lose: a declared unsaved form, a typed field,
 *  a save or upload on its way, held work. An editor address alone is not. Asked
 *  by Refresh now and before a missing-file recovery reloads. */
export function workOnScreen(): boolean {
  return (
    leaveGuardActive() ||
    hasUnsavedWork({ pathname: "", search: "" }) ||
    holds.size > 0 ||
    saving > 0 ||
    typedFieldOnScreen()
  );
}

// A dialog kept in the page but not displayed is not open.
function isShown(el: Element): boolean {
  if (el.closest('[hidden], [aria-hidden="true"], [inert]')) return false;
  for (let node: Element | null = el; node; node = node.parentElement) {
    if (getComputedStyle(node).display === "none") return false;
  }
  return true;
}

// Busy apart from the touched flag: what still counts when the person is leaving the page.
function busyLeaving(): boolean {
  // The repository's own registries: unsaved holders, editor addresses, the leave guard.
  if (workOnScreen() || screenHolds.size > 0 || hasUnsavedWork(window.location)) return true;
  if (Date.now() - savedAt < SAVE_SETTLE_MS) return true;
  if (document.activeElement?.matches(FIELD)) return true;
  // A frame is another site we cannot look into; a video is a camera or a playback.
  if (document.querySelector("iframe, video")) return true;
  return [...document.querySelectorAll(DIALOG)].some(isShown);
}

export function isBusy(): boolean {
  return screenTouched || busyLeaving();
}

/** The portal asks before it reloads itself around this frame (carres/embed.ts):
 *  it cannot see in here, and its own idle clock does not hear this person.
 *  An unknown question is answered busy. */
export function busyFor(moment: unknown): boolean {
  if (moment === "refresh") return workOnScreen();
  if (moment === "leave") return busyLeaving();
  if (moment === "return") return isBusy();
  if (moment === "idle") return isBusy() || Date.now() - activeAt < IDLE_MS;
  return true;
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
      clearTouched();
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
