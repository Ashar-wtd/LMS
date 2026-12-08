import type { Metadata } from "next";
import { PortfolioPage } from "@/components/trainer/portfolio/portfolio-page";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Manage",
};

export default function LearnerManagePage() {
  return <PortfolioPage learnerId={OWN_PORTFOLIO_ID} activeTab="Manage" />;
}
