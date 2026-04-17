import type { Task } from "./task.js";

export class TaskList {
  readonly #tasks: Task[] = [];
  #nextId = 1;

  addTask(title: string): Task {
    const task: Task = {
      id: this.#nextId,
      title: title.trim(),
      status: "todo",
      createdAt: new Date()
    };

    this.#nextId += 1;
    this.#tasks.push(task);
    return task;
  }

  completeTask(id: number): Task {
    const task = this.#tasks.find((entry) => entry.id === id);

    if (!task) {
      throw new Error(`Task ${id} not found`);
    }

    task.status = "done";
    task.completedAt = new Date();
    return task;
  }

  listTasks(): Task[] {
    return [...this.#tasks];
  }

  summary(): { done: number; todo: number; total: number } {
    const done = this.#tasks.filter((task) => task.status === "done").length;

    return {
      done,
      todo: this.#tasks.length - done,
      total: this.#tasks.length
    };
  }
}
