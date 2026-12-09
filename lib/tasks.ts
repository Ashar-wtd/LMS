import { addDays } from "@/lib/date";
import type { TaskFilters, TaskStatus, TrainerTask } from "@/types/tasks";

export const EMPTY_TASK_FILTERS: TaskFilters = {
  cohortId: "",
  learnerId: "",
  status: "",
};

/** Tasks that match every filter that is set. */
export function filterTasks(
  tasks: TrainerTask[],
  filters: TaskFilters,
): TrainerTask[] {
  return tasks.filter(
    (task) =>
      (!filters.cohortId || task.cohortId === filters.cohortId) &&
      (!filters.learnerId || task.learnerId === filters.learnerId) &&
      (!filters.status || task.status === filters.status),
  );
}

/** Number of tasks still to be finished, which is every task not marked complete. */
export function countOutstandingTasks(tasks: TrainerTask[]): number {
  return tasks.filter((task) => task.status !== "complete").length;
}

/** The learners that appear in `tasks`, one entry each, for the Learner filter. */
export function getTaskLearners(
  tasks: TrainerTask[],
): { id: string; name: string }[] {
  const names = new Map(
    tasks.map((task) => [task.learnerId, task.learnerName]),
  );
  return Array.from(names, ([id, name]) => ({ id, name }));
}

/** Choices of the "Period" filter: how far back the date a task was set may be. */
export const TASK_PERIODS = [
  { days: 7, label: "Last 7 days" },
  { days: 30, label: "Last 30 days" },
  { days: 365, label: "Last 12 months" },
];

/** Filters on a learner's task list. `null` and "" mean "show all". */
export interface LearnerTaskFilters {
  /** Tasks set before this ISO date are left out. */
  setSince: string | null;
  status: TaskStatus | "";
}

/** The earliest "date set" a period allows, counting back from today. */
export function getPeriodStart(today: string, days: number): string {
  return addDays(today, -days);
}

/** A learner's tasks that match every filter that is set. */
export function filterLearnerTasks(
  tasks: TrainerTask[],
  { setSince, status }: LearnerTaskFilters,
): TrainerTask[] {
  // ISO dates sort like text, so they can be compared as strings.
  return tasks.filter(
    (task) =>
      (!setSince || task.setAt.slice(0, 10) >= setSince) &&
      (!status || task.status === status),
  );
}

/**
 * Choices of the "Status" filter on the learner's own task list. They group
 * the statuses the way a learner thinks of them. "" is "Show all".
 */
export const OWN_TASK_GROUPS = [
  { value: "pending", label: "Pending task" },
  { value: "completed", label: "Completed" },
  { value: "active", label: "Active" },
] as const;

export type OwnTaskGroup = (typeof OWN_TASK_GROUPS)[number]["value"];

/** Whether a task belongs to one of the learner's filter groups. */
export function isInTaskGroup(task: TrainerTask, group: OwnTaskGroup): boolean {
  if (group === "completed") return task.status === "complete";
  if (group === "active") return task.status === "in-progress";
  // "Pending" is everything still to be finished, the same tasks the banner counts.
  return task.status !== "complete";
}
