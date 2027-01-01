import { createRoot } from "react-dom/client";
import { lookAgain, startUpgradeState, testerCodeNow, wasRefused, watchAnswer } from "./state";
import { SystemUpgrade } from "./SystemUpgrade";
import { engineOrigin } from "./app";
import { useAuth } from "@/lib/auth";

/** The engine's screens, shown in the portal's frame, draw no cover of their own: they say here when they were refused,
 *  and get the tester code from here. Only the engine's own address is listened to or told anything. */
function followTheFrame(): void {
  let frame: Window | null = null;
  let told = "";
  const tell = () => {
    const to = engineOrigin();
    if (frame && to) frame.postMessage({ type: "carres:tester", code: testerCodeNow() }, to);
    told = testerCodeNow();
  };
  window.addEventListener("message", (e: MessageEvent) => {
    const said = e.data as { type?: unknown; refused?: unknown; byPerson?: unknown } | null;
    if (said?.type !== "carres:maintenance" || e.origin !== engineOrigin()) return;
    frame = e.source as Window;
    tell();
    if (said.refused === true) wasRefused(said.byPerson === true);
  });
  watchAnswer(() => { if (told !== testerCodeNow()) tell(); });
}

/** Its own small tree: it must show over the sign-in page too, and still work if the app itself cannot draw. */
export function startSystemUpgrade(): void {
  startUpgradeState();
  followTheFrame();
  useAuth.subscribe((a, b) => { if (!a.session !== !b.session) lookAgain(); });
  const host = document.createElement("div");
  host.setAttribute("data-system-upgrade", "");
  document.body.prepend(host);
  createRoot(host).render(<SystemUpgrade />);
}
