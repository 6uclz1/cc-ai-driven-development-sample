import { describe, expect, it } from "vitest";

import { renderReport } from "../src/report.js";

describe("exercise 3 refactor", () => {
  it("renders markdown checklists", () => {
    expect(
      renderReport([
        { title: "Review duplicated formatting", done: false },
        { title: "Keep tests green", done: true }
      ])
    ).toBe("- [ ] Review duplicated formatting\n- [x] Keep tests green");
  });
});
