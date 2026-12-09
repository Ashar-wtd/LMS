import { notFound } from "next/navigation";
import { ProgressOverviewBoard } from "@/components/trainer/progress/progress-overview";
import { getLearnerPortfolio } from "@/lib/mock/learner-portfolio";
import { getProgressOverview } from "@/lib/mock/progress";

interface ProgressOverviewViewProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
}

/** A learner's progress, unit by unit. Shared by the trainer's and the learner's portal. */
export async function ProgressOverviewView({
  learnerId,
}: ProgressOverviewViewProps) {
  const [portfolio, overview] = await Promise.all([
    getLearnerPortfolio(learnerId),
    getProgressOverview(learnerId),
  ]);
  if (!portfolio) notFound();

  return (
    <ProgressOverviewBoard
      learnerId={learnerId}
      overallPercent={portfolio.progressPercent}
      overview={overview}
    />
  );
}
