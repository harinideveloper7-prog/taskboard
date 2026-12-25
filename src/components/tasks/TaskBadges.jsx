import { Badge } from "@/components/ui/badge";

const STATUS_STYLES = {
  "To Do": "bg-zinc-100 text-zinc-700 border-zinc-200",
  "In Progress": "bg-sky-50 text-sky-700 border-sky-200",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const PRIORITY_STYLES = {
  Low: "bg-zinc-100 text-zinc-600 border-zinc-200",
  Medium: "bg-amber-50 text-amber-700 border-amber-200",
  High: "bg-rose-50 text-rose-700 border-rose-200",
};

export function StatusBadge({ status }) {
  return (
    <Badge
      variant="outline"
      className={`rounded-md text-xs font-medium ${STATUS_STYLES[status] || STATUS_STYLES["To Do"]}`}
    >
      {status}
    </Badge>
  );
}

export function PriorityBadge({ priority }) {
  return (
    <Badge
      variant="outline"
      className={`rounded-md text-xs font-medium ${PRIORITY_STYLES[priority] || PRIORITY_STYLES.Low}`}
    >
      {priority}
    </Badge>
  );
}