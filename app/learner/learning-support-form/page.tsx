import type { Metadata } from "next";
import { LearningSupportView } from "@/components/trainer/learning-support/learning-support-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Learning Support Form",
};

export default function LearnerLearningSupportFormPage() {
  return <LearningSupportView learnerId={OWN_PORTFOLIO_ID} />;
}
