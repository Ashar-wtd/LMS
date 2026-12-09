import type { Metadata } from "next";
import { NewWitnessView } from "@/components/trainer/witnesses/witness-views";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Create Expert/ Witnesses",
};

export default function LearnerNewWitnessPage() {
  return <NewWitnessView learnerId={OWN_PORTFOLIO_ID} />;
}
