import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LearningActivityEditor } from "@/components/trainer/learning-activities/learning-activity-editor";
import { getLearningActivity } from "@/lib/mock/learning-activities";

export const metadata: Metadata = {
  title: "Learning Activity",
};

interface PageProps {
  params: Promise<{ learnerId: string; activityRef: string }>;
}

export default function LearningActivityPage({ params }: PageProps) {
  return (
    // The learner and the activity come from the URL, which is only known per request.
    <Suspense
      fallback={
        <p className="text-sm text-neutral-500">Loading learning activity…</p>
      }
    >
      <Activity params={params} />
    </Suspense>
  );
}

async function Activity({ params }: PageProps) {
  const { learnerId, activityRef } = await params;
  const activity = await getLearningActivity(learnerId, activityRef);
  if (!activity) notFound();

  return <LearningActivityEditor learnerId={learnerId} activity={activity} />;
}
