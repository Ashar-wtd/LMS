import type { Metadata } from "next";
import { Suspense } from "react";
import { LearningActivityList } from "@/components/trainer/learning-activities/learning-activity-list";
import { BackLink } from "@/components/ui/back-link";
import { getLearnerPath } from "@/config/learner-portfolio";
import { getLearningActivities } from "@/lib/mock/learning-activities";

export const metadata: Metadata = {
  title: "Learning Activities",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function LearningActivitiesPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense
      fallback={
        <p className="text-sm text-neutral-500">Loading learning activities…</p>
      }
    >
      <Activities params={params} />
    </Suspense>
  );
}

async function Activities({ params }: PageProps) {
  const { learnerId } = await params;
  const list = await getLearningActivities(learnerId);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink
          href={getLearnerPath(learnerId)}
          label="Back to learner portfolio"
        />
        <h1 className="text-xl font-bold text-neutral-900">
          Learning Activities
        </h1>
      </div>

      <LearningActivityList learnerId={learnerId} list={list} />
    </div>
  );
}
