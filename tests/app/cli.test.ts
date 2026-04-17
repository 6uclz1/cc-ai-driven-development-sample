import { describe, expect, it } from "vitest";

import { runCli } from "../../src/cli.js";

describe("runCli", () => {
  it("prints the added task", () => {
    const result = runCli(["node", "src/cli.ts", "add", "Open", "the", "tutorial"]);

    expect(result).toBe("Added #1: Open the tutorial");
  });

  it("prints summary for the in-memory list", () => {
    const result = runCli(["node", "src/cli.ts", "summary"]);

    expect(result).toBe("todo=0 done=0 total=0");
  });
});

