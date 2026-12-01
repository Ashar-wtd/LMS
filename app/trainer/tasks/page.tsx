import type { Metadata } from "next";
import { TaskBoard } from "@/components/trainer/tasks/task-board";
import { Panel } from "@/components/ui/panel";
import { getTrainerTasks } from "@/lib/mock/tasks";
import type { CohortOption } from "@/types/cohort";

export const metadata: Metadata = {
  title: "Tasks",
};

// TODO: load the trainer's cohorts from the API.
const cohorts: CohortOption[] = [];

export default async function TrainerTasksPage() {
  const tasks = await getTrainerTasks();

  return (
    <Panel title="Tasks" headingLevel="h1">
      <TaskBoard tasks={tasks} cohorts={cohorts} />
    </Panel>
  );
}
