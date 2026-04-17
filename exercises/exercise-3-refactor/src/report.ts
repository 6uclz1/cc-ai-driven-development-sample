export interface ReportEntry {
  title: string;
  done: boolean;
}

function formatTitle(title: string): string {
  return title.trim();
}

function formatTodoEntry(entry: ReportEntry): string {
  return `- [ ] ${formatTitle(entry.title)}`;
}

function formatDoneEntry(entry: ReportEntry): string {
  return `- [x] ${formatTitle(entry.title)}`;
}

export function renderReport(entries: ReportEntry[]): string {
  return entries
    .map((entry) => (entry.done ? formatDoneEntry(entry) : formatTodoEntry(entry)))
    .join("\n");
}

