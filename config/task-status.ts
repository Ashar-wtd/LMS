import type { PillTone } from "@/components/ui/pill";
import type { TaskStatus } from "@/types/tasks";

interface TaskStatusStyle {
  label: string;
  /** Colour of the status pill in tables. */
  tone: PillTone;
  /** Text colour for the compact "dot and label" form. */
  textClass: string;
}

/** Label and colours for each task status, in the order the filter lists them. */
export const TASK_STATUSES: Record<TaskStatus, TaskStatusStyle> = {
  "in-progress": {
    label: "In Progress",
    tone: "accent",
    textClass: "text-violet-600",
  },
  complete: { label: "Complete", tone: "success", textClass: "text-green-600" },
  pending: { label: "Pending", tone: "info", textClass: "text-sky-600" },
  approved: {
    label: "Approved",
    tone: "warning",
    textClass: "text-amber-600",
  },
  overdue: { label: "Overdue", tone: "danger", textClass: "text-red-600" },
  rejected: {
    label: "Rejected",
    tone: "neutral",
    textClass: "text-neutral-500",
  },
};
