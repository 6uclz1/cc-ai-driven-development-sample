import { TaskList } from "./domain/task-list.js";

export function runCli(argv: string[]): string {
  const [, , command, ...args] = argv;
  const taskList = new TaskList();

  if (command === "add") {
    const title = args.join(" ").trim();

    if (!title) {
      throw new Error("Task title is required");
    }

    const task = taskList.addTask(title);
    return `Added #${task.id}: ${task.title}`;
  }

  if (command === "summary") {
    const summary = taskList.summary();
    return `todo=${summary.todo} done=${summary.done} total=${summary.total}`;
  }

  return "Usage: npm run cli -- <add|summary> [args]";
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(runCli(process.argv));
}
