import type { Metadata } from "next";
import { Suspense } from "react";
import { LearningJourneyView } from "@/components/trainer/progress/learning-journey-view";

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
  return <LearningJourneyView learnerId={learnerId} />;
}
