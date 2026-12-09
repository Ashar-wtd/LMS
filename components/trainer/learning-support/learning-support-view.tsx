import { LearningSupportForm } from "@/components/trainer/learning-support/learning-support-form";
import { LearningSupportSummary } from "@/components/trainer/learning-support/learning-support-summary";
import { PageHeading } from "@/components/ui/page-heading";
import {
  getLearnerPath,
  getPortfolioBackLabel,
  isOwnPortfolio,
} from "@/config/learner-portfolio";
import { getLearningSupportForm } from "@/lib/mock/learning-support";

interface LearningSupportViewProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
}

/**
 * The "5.Learning Support Form" page. A trainer fills the form in. The
 * learner sees the same answers and cannot change them.
 */
export async function LearningSupportView({
  learnerId,
}: LearningSupportViewProps) {
  const formsHref = getLearnerPath(learnerId, "forms");
  const data = await getLearningSupportForm(learnerId);

  return (
    <div className="space-y-4">
      <PageHeading
        title="5.Learning Support Form"
        backHref={formsHref}
        backLabel={getPortfolioBackLabel(learnerId)}
      />
      {isOwnPortfolio(learnerId) ? (
        <LearningSupportSummary form={data.form} cancelHref={formsHref} />
      ) : (
        <LearningSupportForm data={data} cancelHref={formsHref} />
      )}
    </div>
  );
}
