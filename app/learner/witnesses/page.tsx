import type { Metadata } from "next";
import { WitnessesView } from "@/components/trainer/witnesses/witness-views";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Expert/ Witnesses",
};

export default function LearnerWitnessesPage() {
  return <WitnessesView learnerId={OWN_PORTFOLIO_ID} />;
}
