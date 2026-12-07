import type { Metadata } from "next";
import { Suspense } from "react";
import { ScorecardsBoard } from "@/components/trainer/progress/scorecards-board";
import { getLearningGrowth, getScorecards } from "@/lib/mock/progress";

export const metadata: Metadata = {
  title: "Scorecards",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function ScorecardsPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense fallback={<p className="text-sm text-neutral-500">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId } = await params;
  const [scorecards, growth] = await Promise.all([
    getScorecards(learnerId),
    getLearningGrowth(learnerId),
  ]);

  return (
    <ScorecardsBoard
      learnerId={learnerId}
      scorecards={scorecards}
      growth={growth}
    />
  );
}
