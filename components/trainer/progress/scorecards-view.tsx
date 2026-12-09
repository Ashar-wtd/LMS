import { ScorecardsBoard } from "@/components/trainer/progress/scorecards-board";
import { getLearningGrowth, getScorecards } from "@/lib/mock/progress";

interface ScorecardsViewProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
}

/** A learner's scorecards and learning growth. Shared by the trainer's and the learner's portal. */
export async function ScorecardsView({ learnerId }: ScorecardsViewProps) {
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
