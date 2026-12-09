import type { Metadata } from "next";
import { Suspense } from "react";
import { ScorecardView } from "@/components/trainer/progress/scorecard-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Scorecard",
};

interface PageProps {
  params: Promise<{ scorecardId: string }>;
}

export default function LearnerScorecardPage({ params }: PageProps) {
  return (
    // What to show comes from the URL, which is only known per request.
    <Suspense fallback={<p className="text-sm text-neutral-500">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { scorecardId } = await params;
  return (
    <ScorecardView learnerId={OWN_PORTFOLIO_ID} scorecardId={scorecardId} />
  );
}
