import type { Metadata } from "next";
import { GapAnalysisView } from "@/components/trainer/progress/gap-analysis-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Gap Analysis",
};

export default function LearnerGapAnalysisPage() {
  return <GapAnalysisView learnerId={OWN_PORTFOLIO_ID} />;
}
