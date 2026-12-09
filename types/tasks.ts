export type TaskStatus =
  "in-progress" | "complete" | "pending" | "approved" | "overdue" | "rejected";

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

/** A task as listed in the top bar's task menu. */
export interface TaskSummary {
  id: string;
  title: string;
  /** ISO date and time, "YYYY-MM-DDTHH:mm". */
  updatedAt: string;
  status: TaskStatus;
}

/** What the top bar's task menu shows. */
export interface TaskMenuData {
  /** Number on the badge: tasks still to be finished. */
  outstandingCount: number;
  /** The most recent tasks, newest first. */
  recent: TaskSummary[];
}
