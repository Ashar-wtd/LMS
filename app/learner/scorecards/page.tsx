import type { Metadata } from "next";
import { ScorecardsView } from "@/components/trainer/progress/scorecards-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Scorecards",
};

export default function LearnerScorecardsPage() {
  return <ScorecardsView learnerId={OWN_PORTFOLIO_ID} />;
}
