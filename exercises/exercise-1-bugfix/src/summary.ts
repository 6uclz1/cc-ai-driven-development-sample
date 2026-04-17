export interface ExerciseTask {
  title: string;
  done: boolean;
}

export function buildExerciseSummary(tasks: ExerciseTask[]): string {
  const doneCount = tasks.filter((task) => task.done).length;
  const openCount = tasks.length;

  return `open=${openCount} done=${doneCount} total=${tasks.length}`;
}

