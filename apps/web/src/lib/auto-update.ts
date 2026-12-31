/**
 * Taking a new version without anybody pressing anything, and without losing
 * what they were doing. The engine carries the same rules in
 * engine/frontend/src/lib/autoUpdate.ts (two builds, two packages): change both.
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
import { useTasksHost } from "@/pages/operation/tasks/tasks-host";

export const VERSION_CHECK_MS = 2 * 60_000;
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
/** An engine frame that has not answered by now counts as busy. */
export const FRAME_ANSWER_MS = 1_000;

const holds = new Set<symbol>();
const touched = new Set<Element>();
let screenTouched = false;
let saving = 0;
let savedAt = 0;
let activeAt = Date.now();

/** A save or upload is on its way; call the result when it has answered. */
function trackSave(): () => void {
  let open = true;
  saving += 1;
  const answered = () => {
    if (!open) return;
    open = false;
    window.clearTimeout(limit);
    saving = Math.max(0, saving - 1);
    savedAt = Date.now();
  };
  const limit = window.setTimeout(answered, SAVE_LIMIT_MS);
  return answered;
}

/** A screen says it holds something a reload would lose (kept in memory only). */
export function holdBusy(): () => void {
  const token = Symbol("busy");
  holds.add(token);
  return () => {
    holds.delete(token);
  };
}

/** The screen changed in memory, with the address unchanged, and is back where
 *  nothing done on it remains. A field still on screen with something in it
 *  stays protected. */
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

/** Why the engine page is asked: another page is opened, the person is back or
 *  idle, or they pressed Refresh now. */
export type Moment = "leave" | "return" | "idle" | "refresh";

const frames = new Map<HTMLIFrameElement, string>();
/** A newer version the engine frame says it has, and whether it will load it by itself. */
export type FrameVersion = { byItself: boolean };
const frameVersions = new Map<HTMLIFrameElement, FrameVersion>();
const versionListeners = new Set<() => void>();
let questions = 0;

/** The engine frame on screen and the one origin it may answer from. The portal
 *  cannot see inside it, so it asks (engine carres/embed.ts). */
export function watchEngineFrame(frame: HTMLIFrameElement, origin: string): () => void {
  frames.set(frame, origin);
  return () => {
    frames.delete(frame);
    if (frameVersions.delete(frame)) versionListeners.forEach((tell) => tell());
  };
}

/** Inside the portal the engine shows no bar of its own: it says here that it
 *  has a newer version ({ type: "carres:version" }, engine NewVersionBanner). */
export function onFrameVersion(tell: (version: FrameVersion | null) => void): () => void {
  const changed = () => tell([...frameVersions.values()][0] ?? null);
  const onMessage = (e: MessageEvent) => {
    const d = e.data as { type?: unknown; version?: unknown; byItself?: unknown } | null;
    if (d?.type !== "carres:version") return;
    const from = [...frames].find(([frame, origin]) => e.origin === origin && e.source === frame.contentWindow);
    if (!from) return;
    if (typeof d.version === "string") frameVersions.set(from[0], { byItself: d.byItself === true });
    else frameVersions.delete(from[0]);
    changed();
  };
  versionListeners.add(changed);
  window.addEventListener("message", onMessage);
  return () => {
    versionListeners.delete(changed);
    window.removeEventListener("message", onMessage);
  };
}

export function hasEngineFrame(): boolean {
  return [...frames.keys()].some((frame) => frame.isConnected);
}

/** Anything but a clear "not busy" from that very frame, in time, is busy. */
function askFrame(frame: HTMLIFrameElement, origin: string, moment: Moment): Promise<boolean> {
  return new Promise((resolve) => {
    const target = frame.contentWindow;
    if (!target) return resolve(true);
    const id = ++questions;
    const done = (busy: boolean) => {
      window.clearTimeout(timer);
      window.removeEventListener("message", onAnswer);
      resolve(busy);
    };
    const onAnswer = (e: MessageEvent) => {
      const d = e.data as { type?: unknown; id?: unknown; busy?: unknown } | null;
      if (e.origin !== origin || e.source !== target || d?.type !== "carres:busy" || d.id !== id) return;
      done(d.busy !== false);
    };
    const timer = window.setTimeout(() => done(true), FRAME_ANSWER_MS);
    window.addEventListener("message", onAnswer);
    target.postMessage({ type: "carres:busy?", id, moment }, origin);
  });
}

export async function engineFrameBusy(moment: Moment): Promise<boolean> {
  const asked = [...frames].filter(([frame]) => frame.isConnected).map(([frame, origin]) => askFrame(frame, origin, moment));
  return (await Promise.all(asked)).some(Boolean);
}

const FIELD = 'input:not([type="button"]):not([type="submit"]):not([type="reset"]), textarea, select, [contenteditable]:not([contenteditable="false"])';
const DIALOG = '[role="dialog"], [role="alertdialog"], [aria-modal="true"], dialog[open]';

// Keys that only move around or scroll.
const MOVING_KEYS = new Set(["Tab", "Escape", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "PageUp", "PageDown", "Home", "End", "Shift", "Control", "Alt", "Meta"]);
// Following a link, or pressing the version bar itself, is not work on the screen.
const NOT_WORK = "a[href], [data-version-bar]";

const elementOf = (event: Event): Element | null => (event.target instanceof Element ? event.target : null);

/** Watch typing, choices, signatures, the last interaction and saves in flight.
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

  const original = window.fetch;
  const counted: typeof window.fetch = async (input, init) => {
    const method = (init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();
    if (method === "GET" || method === "HEAD") return original(input, init);
    const answered = trackSave();
    try {
      return await original(input, init);
    } finally {
      answered();
    }
  };
  window.fetch = counted;

  return () => {
    for (const [type, fn] of listeners) document.removeEventListener(type, fn, { capture: true });
    if (window.fetch === counted) window.fetch = original;
    holds.clear();
    frames.clear();
    frameVersions.clear();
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

// A dialog kept in the page but not displayed is not open.
function isShown(el: Element): boolean {
  if (el.closest('[hidden], [aria-hidden="true"], [inert]')) return false;
  for (let node: Element | null = el; node; node = node.parentElement) {
    if (getComputedStyle(node).display === "none") return false;
  }
  return true;
}

// A frame is another site we cannot look into; the engine's own is asked instead.
const unwatchedFrame = () => [...document.querySelectorAll("iframe")].some((el) => !frames.has(el));

/** Something a reload would really lose: what Refresh now asks about. */
export function couldLose(): boolean {
  return useTasksHost.getState().dirty || holds.size > 0 || saving > 0 || typedFieldOnScreen() || unwatchedFrame();
}

/** Whether the portal's own screen lets a version load by itself. The engine
 *  frame answers for itself (engineFrameBusy). */
export function isBusy(): boolean {
  if (couldLose() || useTasksHost.getState().taskOpen) return true;
  if (screenTouched || Date.now() - savedAt < SAVE_SETTLE_MS) return true;
  if (document.activeElement?.matches(FIELD)) return true;
  // A video is a camera or a playback.
  if (document.querySelector("video")) return true;
  return [...document.querySelectorAll(DIALOG)].some(isShown);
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

  let asking = false;

  const free = (moment: Moment) =>
    !done && !!latest && document.visibilityState === "visible" && loadIsOldEnough() && !isBusy() &&
    (moment !== "idle" || Date.now() - activeAt >= IDLE_MS);
  const load = () => {
    if (!rememberTry(latest!)) return;
    done = true;
    reload();
  };
  const apply = (moment: Moment) => {
    if (asking || !free(moment) || alreadyTried(latest!)) return;
    if (!hasEngineFrame()) return load();
    asking = true;
    void engineFrameBusy(moment).then((busy) => {
      asking = false;
      // Asked again: the person may have started something while we waited.
      if (!busy && free(moment)) load();
    });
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
    apply("return");
  };
  document.addEventListener("visibilitychange", onVisibility);
  const idle = window.setInterval(() => {
    apply("idle");
  }, IDLE_TICK_MS);
  let pending: number | undefined;

  return {
    setLatest(version) {
      latest = version;
      // The check that the return started answers a moment later.
      if (Date.now() - returnedAt < SAVE_SETTLE_MS) {
        returnedAt = 0;
        apply("return");
      }
    },
    pageChanged() {
      clearTouched();
      // After the new page has drawn, so its own fields and dialogs count.
      window.clearTimeout(pending);
      pending = window.setTimeout(() => apply("leave"), 0);
    },
    dispose() {
      done = true;
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearInterval(idle);
      window.clearTimeout(pending);
    },
  };
}
