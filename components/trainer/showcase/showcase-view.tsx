import { PortfolioShowcase } from "@/components/trainer/showcase/portfolio-showcase";
import { PageHeading } from "@/components/ui/page-heading";
import {
  getLearnerPath,
  getPortfolioBackLabel,
} from "@/config/learner-portfolio";
import { getShowcaseActivities } from "@/lib/mock/showcase";

interface ShowcaseViewProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
}

/** The Showcase page. Shared by the trainer's and the learner's portal. */
export async function ShowcaseView({ learnerId }: ShowcaseViewProps) {
  const activities = await getShowcaseActivities(learnerId);

  return (
    <div className="space-y-4">
      <PageHeading
        title="Showcase"
        backHref={getLearnerPath(learnerId, "manage")}
        backLabel={getPortfolioBackLabel(learnerId)}
      />
      <PortfolioShowcase learnerId={learnerId} activities={activities} />
    </div>
  );
}
