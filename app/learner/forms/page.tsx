import type { Metadata } from "next";
import { PortfolioPage } from "@/components/trainer/portfolio/portfolio-page";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Forms",
};

export default function LearnerFormsPage() {
  return <PortfolioPage learnerId={OWN_PORTFOLIO_ID} activeTab="Forms" />;
}
