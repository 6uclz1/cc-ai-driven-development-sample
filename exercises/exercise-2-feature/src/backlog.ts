export interface BacklogTask {
  title: string;
  priority: "low" | "medium" | "high";
}

export interface BacklogQuery {
  priority?: "low" | "medium" | "high";
}

export function filterBacklog(tasks: BacklogTask[], query: BacklogQuery): BacklogTask[] {
  return query.priority ? [...tasks] : [...tasks];
}
