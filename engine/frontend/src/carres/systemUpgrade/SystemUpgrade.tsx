// The same file in apps/web/src/systemUpgrade and engine/frontend/src/carres/systemUpgrade; copies.test.ts there keeps them
// equal. What differs between the two is in app.ts beside it.
import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { isSignedIn } from "./app";
import { noticeSeen, upgradeNotice } from "./notice";
import { askNow, dropTesterCode, keepTesterCode, lastAnswer, pressRefused, upgradeScreen, watchAnswer, type UpgradeAnswer } from "./state";
import { cancelledOn, clockTime, minutesLeft, oneTime, plannedOn, startsAtWords, WORDS } from "./words";
import "./systemUpgrade.css";

const QUIET_KEYS = ["keydown", "paste"] as const;

function Tester() {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  const field = useId();

  const enter = async (e: FormEvent) => {
    e.preventDefault();
    const typed = code.trim();
    if (!typed || busy) return;
    setBusy(true);
    setWrong(null);
    await askNow(); // a question already on its way does not carry the code
    keepTesterCode(typed);
    const answer = await askNow();
    if (!answer?.tester) {
      dropTesterCode();
      setWrong(answer ? WORDS.wrongCode : WORDS.noAnswer);
    }
    setBusy(false);
  };

  if (!open) return <button type="button" className="hz-upgrade-link" onClick={() => setOpen(true)}>Tester</button>;
  return (
    <form onSubmit={(e) => void enter(e)}>
      <label htmlFor={field}>Tester code</label>
      <input id={field} type="password" autoComplete="off" autoFocus value={code} onChange={(e) => setCode(e.target.value)} />
      {wrong && <p role="alert" className="hz-upgrade-wrong">{wrong}</p>}
      <button type="submit" disabled={busy}>{busy ? "Checking" : "Enter"}</button>
    </form>
  );
}

/** The phone's Back button must not leave a page that holds typed text: it lands on a copy of this same page. */
function stayOnThisPage(): () => void {
  const { state } = window.history;
  const { href } = window.location;
  const again = () => window.history.pushState(state, "", href);
  const back = (e: PopStateEvent) => { e.stopImmediatePropagation(); again(); };
  again();
  window.addEventListener("popstate", back, true);
  return () => window.removeEventListener("popstate", back, true);
}

function Cover({ answer, now }: { answer: UpgradeAnswer | null; now: number }) {
  const ref = useRef<HTMLDialogElement>(null);
  const title = useId();
  const [signedIn] = useState(isSignedIn);

  useEffect(stayOnThisPage, []);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const show = () => {
      if (dialog.open) return;
      // Old phone browsers have no showModal.
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    };
    const stay = (e: Event) => e.preventDefault();
    const keep = (e: Event) => {
      e.stopPropagation();
      if (e instanceof KeyboardEvent && e.key === "Escape") e.preventDefault();
    };
    show();
    dialog.querySelector("h1")?.focus();
    dialog.addEventListener("cancel", stay);
    dialog.addEventListener("close", show);
    for (const key of QUIET_KEYS) dialog.addEventListener(key, keep);
    return () => {
      dialog.removeEventListener("cancel", stay);
      dialog.removeEventListener("close", show);
      for (const key of QUIET_KEYS) dialog.removeEventListener(key, keep);
      if (dialog.open) dialog.close?.();
    };
  }, []);

  const end = answer?.expectedEndAt ?? null;
  const serverNow = now + (answer?.clockAhead ?? 0);
  const back = end !== null && end > serverNow ? clockTime(end, serverNow) : null;
  return (
    <dialog ref={ref} className="hz-upgrade-cover" aria-labelledby={title}>
      <div className="hz-upgrade-name">Carres</div>
      <div className="hz-upgrade-main">
        <h1 id={title} tabIndex={-1}>{WORDS.title}</h1>
        {end !== null && (
          <div className="hz-upgrade-back" data-long={back?.includes(",") || undefined}>
            {back ? <><div>{WORDS.back}</div><strong>{back}</strong></> : WORDS.late}
          </div>
        )}
        {answer?.note && <p className="hz-upgrade-note">{answer.note}</p>}
        <p>{WORDS.text}</p>
        {signedIn && <p className="hz-upgrade-strong">{WORDS.typed}</p>}
        {signedIn && pressRefused() && <p className="hz-upgrade-strong">{WORDS.refused}</p>}
      </div>
      <Tester />
    </dialog>
  );
}

type Press = { label: string; go: () => void };

/** Takes its own row at the top; the page below is told how high it is (systemUpgrade.css). */
function Bar({ strong, more, left, press }: { strong: string; more?: string; left?: string; press?: Press }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const bar = ref.current;
    const page = document.documentElement;
    if (!bar) return;
    const measure = () => page.style.setProperty("--hz-upgrade-bar", `${bar.offsetHeight}px`);
    const watch = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    measure();
    watch?.observe(bar);
    page.setAttribute("data-upgrade-bar", "");
    return () => { watch?.disconnect(); page.removeAttribute("data-upgrade-bar"); };
  }, []);
  return (
    <div ref={ref} className="hz-upgrade-bar" data-soon={left ? "" : undefined}>
      <div role="status"><strong>{strong}</strong>{more && <> <span>{more}</span></>}</div>
      {left && <div className="hz-upgrade-left">{left}</div>}
      {press && <button type="button" onClick={press.go}>{press.label}</button>}
    </div>
  );
}

/** The maintenance lines and cover. It sits beside the app, never around it, so nothing behind it is unmounted or reloaded. */
export function SystemUpgrade() {
  const answer = useSyncExternalStore(watchAnswer, lastAnswer);
  const [, setTurn] = useState(0);
  const redraw = () => setTurn((n) => n + 1);
  useEffect(() => watchAnswer(redraw), []); // a refusal changes the screen before the next answer is there
  const now = Date.now();
  const screen = upgradeScreen(answer, now);
  const ticking = screen !== "none";
  useEffect(() => {
    if (!ticking) return;
    const id = window.setInterval(redraw, 1_000);
    return () => window.clearInterval(id);
  }, [ticking]);

  if (screen === "covered") return <Cover answer={answer} now={now} />;
  if (screen === "reopened") return isSignedIn() ? <Bar key="reopened" strong={WORDS.reopened} /> : null;
  if (screen === "testing") return <Bar key="testing" strong={WORDS.testing} press={{ label: "Leave testing", go: () => { dropTesterCode(); void askNow(); } }} />;
  const serverNow = now + (answer?.clockAhead ?? 0);
  if (screen === "soon" && answer?.startsAt) {
    return <Bar key="soon" strong={WORDS.save} more={oneTime(startsAtWords(clockTime(answer.startsAt, serverNow)))} left={minutesLeft(answer.startsAt - serverNow)} />;
  }
  const notice = upgradeNotice(answer, serverNow);
  if (!notice) return null;
  const planned = notice.kind === "planned";
  return (
    <Bar
      key={notice.key}
      strong={oneTime(planned ? plannedOn(notice.startsAt, notice.endsAt) : cancelledOn(notice.startsAt))}
      more={planned ? WORDS.prepare : WORDS.workOn}
      press={{ label: "OK", go: () => { noticeSeen(notice, serverNow); redraw(); } }}
    />
  );
}
