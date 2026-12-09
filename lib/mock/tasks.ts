import type { TaskMenuData, TrainerTask } from "@/types/tasks";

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

const LEARNER_TASK = {
  title: "Please sign your progress review dated 19/06/2025",
  learnerName: "John Doe",
  cohortId: null,
  setAt: "2025-06-19T04:10",
  dueAt: "2025-06-17T01:23",
  completedAt: "2025-07-01T00:00",
};

/**
 * Sample tasks for one learner, copied from the design. Every learner id
 * returns the same three.
 * TODO: replace with a call to the tasks API.
 */
export async function getLearnerTasks(
  learnerId: string,
): Promise<TrainerTask[]> {
  return [
    {
      ...LEARNER_TASK,
      id: "1",
      learnerId,
      completedAt: null,
      status: "overdue",
    },
    { ...LEARNER_TASK, id: "2", learnerId, status: "complete" },
    { ...LEARNER_TASK, id: "3", learnerId, status: "complete" },
  ];
}

/**
 * The signed-in learner's own tasks. Sample copied from the design: the
 * trainer's sample, with the fourth task approved instead of overdue.
 * TODO: replace with a call to the tasks API for the signed-in learner.
 */
export async function getOwnTasks(): Promise<TrainerTask[]> {
  const tasks = await getTrainerTasks();
  return tasks.map((task) =>
    task.status === "overdue" ? { ...task, status: "approved" } : task,
  );
}

/**
 * Sample entries for the top bar's task menu, copied from the design.
 * TODO: replace with a call to the tasks API.
 */
export async function getTaskMenuData(): Promise<TaskMenuData> {
  const sample = {
    title: "Learning activity added to portfolio",
    updatedAt: "2025-03-10T19:24",
  };

  return {
    outstandingCount: 5,
    recent: [
      { ...sample, id: "1", status: "in-progress" },
      { ...sample, id: "2", status: "in-progress" },
      { ...sample, id: "3", status: "complete" },
    ],
  };
}
