import type { Metadata } from "next";
import { OwnTaskList } from "@/components/learner/tasks/own-task-list";
import { LEARNER_PORTAL_LINKS } from "@/config/learner-nav";
import { getOwnTasks } from "@/lib/mock/tasks";

export const metadata: Metadata = {
  title: "Tasks",
};

export default async function LearnerTasksPage() {
  const tasks = await getOwnTasks();

  return <OwnTaskList tasks={tasks} tasksHref={LEARNER_PORTAL_LINKS.tasks} />;
}
