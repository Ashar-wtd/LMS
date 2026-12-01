import type { TrainerTask } from "@/types/tasks";

const SAMPLE_TASK = {
  title: "Complete your new learning activity Q1: learning acc",
  learnerId: "john-doe",
  learnerName: "John Doe",
  cohortId: null,
  setAt: "2024-12-19T01:59",
  dueAt: "2025-02-13T00:00",
  completedAt: null,
};

/**
 * Sample tasks copied from the design.
 * TODO: replace with a call to the tasks API.
 */
export async function getTrainerTasks(): Promise<TrainerTask[]> {
  return [
    { ...SAMPLE_TASK, id: "1", status: "in-progress" },
    {
      ...SAMPLE_TASK,
      id: "2",
      title:
        "Please sign your recently prepared Plan Of Activity/action by Rob Bastow",
      completedAt: "2025-03-13T00:00",
      status: "complete",
    },
    { ...SAMPLE_TASK, id: "3", status: "pending" },
    {
      ...SAMPLE_TASK,
      id: "4",
      title:
        "You have not recorded any Off-The-Job activity recently. Please record your completed activity.",
      status: "overdue",
    },
    { ...SAMPLE_TASK, id: "5", status: "rejected" },
  ];
}
