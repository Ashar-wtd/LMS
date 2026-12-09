import type { Metadata } from "next";
import { DownloadPortfolioView } from "@/components/trainer/witnesses/download-portfolio-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Download Portfolio",
};

export default function LearnerDownloadPortfolioPage() {
  return <DownloadPortfolioView learnerId={OWN_PORTFOLIO_ID} />;
}
