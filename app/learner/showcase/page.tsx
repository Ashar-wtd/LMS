import type { Metadata } from "next";
import { ShowcaseView } from "@/components/trainer/showcase/showcase-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Showcase",
};

export default function LearnerShowcasePage() {
  return <ShowcaseView learnerId={OWN_PORTFOLIO_ID} />;
}
