import { describe, expect, it } from "vitest";

import { buildExerciseSummary } from "../src/summary.js";

describe("exercise 1 bugfix", () => {
  it("counts only unfinished tasks as open", () => {
    const summary = buildExerciseSummary([
      { title: "Read the failing test", done: false },
      { title: "Ask Claude Code for a root cause", done: true },
      { title: "Apply the fix", done: false }
    ]);

    expect(summary).toBe("open=2 done=1 total=3");
  });
});

