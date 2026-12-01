import type { PillTone } from "@/components/ui/pill";
import type { TaskStatus } from "@/types/tasks";

/** Label and pill colour for each task status, in the order the filter lists them. */
export const TASK_STATUSES: Record<
  TaskStatus,
  { label: string; tone: PillTone }
> = {
  "in-progress": { label: "In Progress", tone: "accent" },
  complete: { label: "Complete", tone: "success" },
  pending: { label: "Pending", tone: "info" },
  overdue: { label: "Overdue", tone: "danger" },
  rejected: { label: "Rejected", tone: "neutral" },
};
