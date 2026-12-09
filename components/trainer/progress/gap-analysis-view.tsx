import { GapAnalysis } from "@/components/trainer/progress/gap-analysis";
import { PageHeading } from "@/components/ui/page-heading";
import {
  getLearnerPath,
  getPortfolioBackLabel,
} from "@/config/learner-portfolio";
import { getGapAnalysis } from "@/lib/mock/progress";

interface GapAnalysisViewProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
}

/** The Gap Analysis page. Shared by the trainer's and the learner's portal. */
export async function GapAnalysisView({ learnerId }: GapAnalysisViewProps) {
  const tree = await getGapAnalysis(learnerId);

  return (
    <div className="space-y-4">
      <PageHeading
        title="Gap Analysis"
        backHref={getLearnerPath(learnerId, "progress")}
        backLabel={getPortfolioBackLabel(learnerId)}
      />
      <GapAnalysis tree={tree} />
    </div>
  );
}
