import type { Metadata } from "next";
import { Suspense } from "react";
import { LearningActivityView } from "@/components/trainer/learning-activities/learning-activity-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Learning Activity",
};

interface PageProps {
  params: Promise<{ activityRef: string }>;
}

export default function LearnerLearningActivityPage({ params }: PageProps) {
  return (
    // The activity comes from the URL, which is only known per request.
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
  const { activityRef } = await params;
  return (
    <LearningActivityView
      learnerId={OWN_PORTFOLIO_ID}
      activityRef={activityRef}
    />
  );
}
