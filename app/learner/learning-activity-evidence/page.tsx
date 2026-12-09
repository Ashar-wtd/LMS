import type { Metadata } from "next";
import { EvidenceView } from "@/components/trainer/evidence/evidence-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Learning Activity Evidence",
};

export default function LearnerEvidenceFilesPage() {
  return <EvidenceView learnerId={OWN_PORTFOLIO_ID} />;
}
