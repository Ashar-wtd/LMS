import type { Metadata } from "next";
import { Suspense } from "react";
import { LearnerTaskList } from "@/components/trainer/learner-tasks/learner-task-list";
import { getLearnerTasks } from "@/lib/mock/tasks";

export const metadata: Metadata = {
  title: "All tasks",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function LearnerTasksPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading tasks…</p>}
    >
      <Tasks params={params} />
    </Suspense>
  );
}

async function Tasks({ params }: PageProps) {
  const { learnerId } = await params;
  return <LearnerTaskList initialTasks={await getLearnerTasks(learnerId)} />;
}
