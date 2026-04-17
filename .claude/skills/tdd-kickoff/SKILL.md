---
name: tdd-kickoff
description: Start a coding task in TDD order. Use when the user wants to fix a bug or add a feature in this tutorial project.
disable-model-invocation: true
allowed-tools: Bash(npm run test:*) Bash(npm run verify) Read Grep Edit
argument-hint: [task]
---

Start the task with a TDD checklist.

1. Restate the target in one sentence.
2. Identify the narrowest failing test to run first.
3. Run or inspect only the minimum code needed to explain the failure.
4. Make the smallest code change that can turn the targeted test green.
5. Re-run the targeted test.
6. If green, evaluate whether a cleanup pass is justified without changing behavior.

When you work in this repository:

- Keep the root sample app green with `npm run verify`.
- Exercises under `exercises/` may start red on purpose.
- Prefer narrow edits over large rewrites.

