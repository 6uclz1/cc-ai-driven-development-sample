import { describe, expect, it } from "vitest";

import { TaskList } from "../../src/domain/task-list.js";

describe("TaskList", () => {
  it("assigns incremental ids when adding tasks", () => {
    const taskList = new TaskList();

    const first = taskList.addTask("Read /help");
    const second = taskList.addTask("Try /powerup");

    expect(first.id).toBe(1);
    expect(second.id).toBe(2);
    expect(first.title).toBe("Read /help");
  });

  it("marks a task as done and records completion time", () => {
    const taskList = new TaskList();
    const task = taskList.addTask("Finish the first tutorial task");

    const completed = taskList.completeTask(task.id);

    expect(completed.status).toBe("done");
    expect(completed.completedAt).toBeInstanceOf(Date);
  });

  it("returns a correct summary", () => {
    const taskList = new TaskList();
    const first = taskList.addTask("Inspect .claude/settings.json");

    taskList.addTask("Run claude doctor");
    taskList.completeTask(first.id);

    expect(taskList.summary()).toEqual({
      done: 1,
      todo: 1,
      total: 2
    });
  });
});

