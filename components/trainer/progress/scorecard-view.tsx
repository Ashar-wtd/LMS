import { notFound } from "next/navigation";
import { ScorecardEditor } from "@/components/trainer/progress/scorecard-editor";
import { getScorecardPath } from "@/config/learner-portfolio";
import { getScorecard } from "@/lib/mock/progress";

interface ScorecardViewProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
  /** "new" for a scorecard that is just being started. */
  scorecardId: string;
}

/** One scorecard, to fill in. Shared by the trainer's and the learner's portal. */
export async function ScorecardView({
  learnerId,
  scorecardId,
}: ScorecardViewProps) {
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
