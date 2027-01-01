// The screens leave the year out of a date of this year, so a test that expects "Tue, 6 Oct" for 2026
// needs today to be in 2026. Import this file in such a test. Only the date stands still, not the timers.
import { afterEach, beforeEach, vi } from "vitest";

beforeEach(() => {
  vi.setSystemTime(new Date("2026-12-31T04:00:00Z"));
});
afterEach(() => {
  vi.useRealTimers();
});
