import type { ActivityType, PlanTaskDraft, PlanTaskKind } from "@/types/visits";

export const TASK_KIND_LABELS: Record<PlanTaskKind, string> = {
  activity: "Activity",
  "learning-activity": "Learning Activity",
};

export const ACTIVITY_TYPE_LABELS: Record<ActivityType, string> = {
  "off-the-job": "Off the job",
  "on-the-job": "On the job",
};

interface TaskDefaults {
  /** Start and due date the task begins with. */
  date: string;
  startBy: string;
  method: string;
}

/** A blank task for the "Add task" dialog. */
export function createTaskDraft(defaults: TaskDefaults): PlanTaskDraft {
  return {
    id: "",
    kind: "activity",
    method: defaults.method,
    startBy: defaults.startBy,
    startDate: defaults.date,
    dueDate: defaults.date,
    activityType: "on-the-job",
    instructions: "",
    files: [],
    outcomeIds: [],
    outcomeEvidence: "",
  };
}

/** Why the task cannot be saved yet, or `null` when it is complete. */
export function getTaskError(task: PlanTaskDraft): string | null {
  const isLearningActivity = task.kind === "learning-activity";

  if (isLearningActivity && task.outcomeIds.length === 0) {
    return "Select at least one outcome.";
  }
  if (!task.startDate || !task.dueDate) {
    return "Enter a start date and a due date.";
  }
  // ISO dates sort like text, so they can be compared as strings.
  if (task.dueDate < task.startDate) {
    return "The due date cannot be before the start date.";
  }
  if (isLearningActivity && !task.instructions.trim()) {
    return "Enter the learner's instructions.";
  }
  return null;
}

/** What the task is, for the Task Overview column. */
export function describeTaskActivity(task: PlanTaskDraft): string {
  return task.kind === "learning-activity"
    ? `${TASK_KIND_LABELS[task.kind]}: ${task.method}`
    : `${TASK_KIND_LABELS[task.kind]}: ${ACTIVITY_TYPE_LABELS[task.activityType]}`;
}
