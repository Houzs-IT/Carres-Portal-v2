import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  FRAME_ANSWER_MS,
  HIDDEN_RETURN_MS,
  IDLE_MS,
  IDLE_TICK_MS,
  MIN_LOAD_AGE_MS,
  installBusyWatch,
  startAutoUpdate,
  watchEngineFrame,
  type AutoUpdate,
} from "./auto-update";

const ENGINE = "https://engine.example.test";
let visibility: DocumentVisibilityState = "visible";
Object.defineProperty(document, "visibilityState", { configurable: true, get: () => visibility });

let off: () => void;
let update: AutoUpdate;
let reload: ReturnType<typeof vi.fn>;

/** An engine page on screen. `reply` is what comes back for each question, or nothing. */
function engine(reply?: { busy: unknown; origin?: string; fromElsewhere?: boolean }) {
  const frame = document.body.appendChild(document.createElement("iframe"));
  const target = frame.contentWindow!;
  const asked = vi.spyOn(target, "postMessage").mockImplementation(((data: { id: number }) => {
    if (!reply) return;
    queueMicrotask(() =>
      window.dispatchEvent(
        new MessageEvent("message", {
          origin: reply.origin ?? ENGINE,
          source: reply.fromElsewhere ? window : target,
          data: { type: "carres:busy", id: data.id, busy: reply.busy },
        }),
      ),
    );
  }) as typeof target.postMessage);
  watchEngineFrame(frame, ENGINE);
  return asked;
}

async function comeBack() {
  visibility = "hidden";
  document.dispatchEvent(new Event("visibilitychange"));
  vi.advanceTimersByTime(HIDDEN_RETURN_MS);
  visibility = "visible";
  document.dispatchEvent(new Event("visibilitychange"));
  await vi.advanceTimersByTimeAsync(FRAME_ANSWER_MS);
}

beforeEach(() => {
  vi.useFakeTimers();
  visibility = "visible";
  sessionStorage.clear();
  vi.setSystemTime(performance.timeOrigin + MIN_LOAD_AGE_MS + 60_000);
  off = installBusyWatch();
  reload = vi.fn();
  update = startAutoUpdate(reload as unknown as () => void);
  update.setLatest("bbb");
});
afterEach(() => {
  update.dispose();
  off();
  document.body.innerHTML = "";
  vi.useRealTimers();
});

describe("an engine page on screen is asked before the portal reloads", () => {
  it("loads when the engine says it is not busy, asking only the engine's address", async () => {
    const asked = engine({ busy: false });
    await comeBack();
    expect(reload).toHaveBeenCalledTimes(1);
    expect(asked).toHaveBeenCalledWith({ type: "carres:busy?", id: expect.any(Number), moment: "return" }, ENGINE);
  });

  it("names the idle moment, which the engine judges with its own idle clock", async () => {
    const asked = engine({ busy: false });
    await vi.advanceTimersByTimeAsync(IDLE_MS + IDLE_TICK_MS);
    expect(asked.mock.calls[0]?.[0]).toMatchObject({ moment: "idle" });
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["it says busy", { busy: true }],
    ["it says something unclear", { busy: undefined }],
    ["it is silent", undefined],
    ["the answer is from another origin", { busy: false, origin: "https://other.example.test" }],
    ["the answer is from another window", { busy: false, fromElsewhere: true }],
  ])("waits when %s", async (_name, reply) => {
    engine(reply);
    await comeBack();
    expect(reload).not.toHaveBeenCalled();
  });

  it("asks on a page change too", async () => {
    const asked = engine({ busy: false });
    update.pageChanged();
    await vi.advanceTimersByTimeAsync(FRAME_ANSWER_MS);
    expect(asked.mock.calls[0]?.[0]).toMatchObject({ moment: "leave" });
    expect(reload).toHaveBeenCalledTimes(1);
  });
});
