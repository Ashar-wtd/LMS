import type { Metadata } from "next";
import { LearningJourneyView } from "@/components/trainer/progress/learning-journey-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Learning Journey",
};

export default function LearnerLearningJourneyPage() {
  return <LearningJourneyView learnerId={OWN_PORTFOLIO_ID} />;
}
