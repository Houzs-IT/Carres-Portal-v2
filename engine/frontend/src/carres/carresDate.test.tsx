import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { CarresDate, carresDateText } from "./carresDate";

describe("Carres date look on Sales Orders", () => {
  it("reads a plain day as that calendar day, with its weekday", () => {
    expect(carresDateText("2026-11-28")).toBe("28 Nov, Sat");
    expect(carresDateText("2026-10-12")).toBe("12 Oct, Mon");
  });
  it("reads a timestamp in Malaysia time", () => {
    expect(carresDateText("2026-11-27T17:30:00Z")).toBe("28 Nov, Sat");
  });
  it("is blank when there is no date", () => {
    expect(carresDateText(null)).toBe("");
    expect(carresDateText("")).toBe("");
    expect(carresDateText("not a date")).toBe("");
    expect(render(<CarresDate value={null} />).container.textContent).toBe("");
  });
  it("shows the weekday lighter", () => {
    const { container } = render(<CarresDate value="2026-11-28" />);
    expect(container.textContent).toBe("28 Nov, Sat");
    expect(container.querySelector(".text-ink-muted")?.textContent).toBe(", Sat");
  });
});
