import { DownloadPortfolio } from "@/components/trainer/witnesses/download-portfolio";
import { PageHeading } from "@/components/ui/page-heading";
import {
  getLearnerPath,
  getPortfolioBackLabel,
} from "@/config/learner-portfolio";
import { getPortfolioDownloadInfo } from "@/lib/mock/witnesses";

interface DownloadPortfolioViewProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
}

/** The Download Portfolio page. Shared by the trainer's and the learner's portal. */
export async function DownloadPortfolioView({
  learnerId,
}: DownloadPortfolioViewProps) {
  const info = await getPortfolioDownloadInfo(learnerId);

  return (
    <div className="space-y-4">
      <PageHeading
        title="Download Portfolio"
        backHref={getLearnerPath(learnerId, "manage")}
        backLabel={getPortfolioBackLabel(learnerId)}
      />
      <DownloadPortfolio info={info} />
    </div>
  );
}
