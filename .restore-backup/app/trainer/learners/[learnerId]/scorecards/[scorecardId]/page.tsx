import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ScorecardEditor } from "@/components/trainer/progress/scorecard-editor";
import { getScorecardPath } from "@/config/learner-portfolio";
import { getScorecard } from "@/lib/mock/progress";

export const metadata: Metadata = {
  title: "Scorecard",
};

interface PageProps {
  params: Promise<{ learnerId: string; scorecardId: string }>;
}

export default function ScorecardPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense fallback={<p className="text-sm text-neutral-500">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId, scorecardId } = await params;
  const scorecard = await getScorecard(learnerId, scorecardId);
  if (!scorecard) notFound();

  return (
    <ScorecardEditor
      scorecard={scorecard}
      // "new" is the address the "Create New Scorecard" button opens.
      startCollapsed={scorecardId === "new"}
      listHref={getScorecardPath(learnerId)}
    />
  );
}
