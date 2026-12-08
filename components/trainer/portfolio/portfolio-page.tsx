import { notFound } from "next/navigation";
import { LearnerPortfolioView } from "@/components/trainer/portfolio/learner-portfolio-view";
import type { PortfolioTab } from "@/config/learner-portfolio";
import { getLearnerPortfolio } from "@/lib/mock/learner-portfolio";

interface PortfolioPageProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
  activeTab?: PortfolioTab;
}

/**
 * Loads a learner's portfolio and shows it under one of its tabs. Shared by
 * the trainer's portfolio pages and the learner's own dashboard.
 */
export async function PortfolioPage({
  learnerId,
  activeTab,
}: PortfolioPageProps) {
  const portfolio = await getLearnerPortfolio(learnerId);
  if (!portfolio) notFound();

  return <LearnerPortfolioView portfolio={portfolio} activeTab={activeTab} />;
}
