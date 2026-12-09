import { LearningJourneyChart } from "@/components/trainer/progress/learning-journey";
import { PageHeading } from "@/components/ui/page-heading";
import {
  getLearnerPath,
  getPortfolioBackLabel,
} from "@/config/learner-portfolio";
import { getLearningJourney } from "@/lib/mock/progress";

interface LearningJourneyViewProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
}

/** The Learning Journey page. Shared by the trainer's and the learner's portal. */
export async function LearningJourneyView({
  learnerId,
}: LearningJourneyViewProps) {
  const journey = await getLearningJourney(learnerId);

  return (
    <div className="space-y-4">
      <PageHeading
        title="Learning Journey"
        backHref={getLearnerPath(learnerId, "progress")}
        backLabel={getPortfolioBackLabel(learnerId)}
      />
      <LearningJourneyChart journey={journey} />
    </div>
  );
}
