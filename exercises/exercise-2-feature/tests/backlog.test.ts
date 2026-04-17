import { describe, expect, it } from "vitest";

import { filterBacklog } from "../src/backlog.js";

describe("exercise 2 feature", () => {
  it("filters backlog items by priority", () => {
    const filtered = filterBacklog(
      [
        { title: "Document /powerup", priority: "high" },
        { title: "Polish README wording", priority: "low" },
        { title: "Explain .claude/settings.json", priority: "high" }
      ],
      { priority: "high" }
    );

    expect(filtered).toEqual([
      { title: "Document /powerup", priority: "high" },
      { title: "Explain .claude/settings.json", priority: "high" }
    ]);
  });
});

