import type { Metadata } from "next";
import { Suspense } from "react";
import { LearningJourneyChart } from "@/components/trainer/progress/learning-journey";
import { BackLink } from "@/components/ui/back-link";
import { getLearnerPath } from "@/config/learner-portfolio";
import { getLearningJourney } from "@/lib/mock/progress";

export const metadata: Metadata = {
  title: "Learning Journey",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function LearningJourneyPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense fallback={<p className="text-sm text-neutral-500">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId } = await params;
  const journey = await getLearningJourney(learnerId);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink
          href={getLearnerPath(learnerId, "progress")}
          label="Back to learner portfolio"
        />
        <h1 className="text-xl font-bold text-neutral-900">Learning Journey</h1>
      </div>

      <LearningJourneyChart journey={journey} />
    </div>
  );
}
