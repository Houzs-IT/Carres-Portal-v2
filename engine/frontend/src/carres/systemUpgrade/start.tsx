// Carres only (not part of Houzs's code): the maintenance line and cover of the engine's pages.
import { CARRES_EMBEDDED, carresPortalOrigin } from "../embed";
import { onRefused, startUpgradeState, takeTesterCode } from "./state";

/** In the portal's frame the portal draws the line and the cover. This app only waits behind them, tells the portal when
 *  a request of its own was refused, and takes the tester code from it. */
function followThePortal(portal: string): void {
  const tell = (said: object) => window.parent.postMessage({ type: "carres:maintenance", ...said }, portal);
  window.addEventListener("message", (e: MessageEvent) => {
    const said = e.data as { type?: unknown; code?: unknown } | null;
    if (e.origin === portal && said?.type === "carres:tester" && typeof said.code === "string") takeTesterCode(said.code);
  });
  onRefused((byPerson) => tell({ refused: true, byPerson }));
  tell({});
}

/** Its own small tree: it must show over the sign-in page too, and still work if the app itself cannot draw. */
export function startSystemUpgrade(): void {
  startUpgradeState();
  const portal = carresPortalOrigin();
  if (portal) return followThePortal(portal);
  if (CARRES_EMBEDDED) return;
  // Fetched now, not when it is needed: a release during the maintenance would have taken the file away.
  void Promise.all([import("react-dom/client"), import("./SystemUpgrade")]).then(([{ createRoot }, { SystemUpgrade }]) => {
    const host = document.createElement("div");
    host.setAttribute("data-system-upgrade", "");
    document.body.prepend(host);
    createRoot(host).render(<SystemUpgrade />);
  }).catch(() => { /* the requests still wait for the opening; the next page load asks for the file again */ });
}
