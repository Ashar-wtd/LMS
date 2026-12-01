import type { TaskFilters, TrainerTask } from "@/types/tasks";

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
