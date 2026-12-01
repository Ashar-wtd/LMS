export type TaskStatus =
  "in-progress" | "complete" | "pending" | "overdue" | "rejected";

/** A task set for a learner. Dates are ISO strings, "YYYY-MM-DDTHH:mm". */
export interface TrainerTask {
  id: string;
  title: string;
  learnerId: string;
  learnerName: string;
  cohortId: string | null;
  setAt: string;
  dueAt: string;
  /** `null` until the task is completed. */
  completedAt: string | null;
  status: TaskStatus;
}

/** Filters on the Tasks page. An empty string means "show all". */
export interface TaskFilters {
  cohortId: string;
  learnerId: string;
  status: TaskStatus | "";
}
