import type { Metadata } from "next";
import { OwnEvidenceList } from "@/components/learner/evidence/own-evidence-list";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";
import { getLearningActivities } from "@/lib/mock/learning-activities";

export const metadata: Metadata = {
  title: "Evidence",
};

export default async function LearnerEvidencePage() {
  const list = await getLearningActivities(OWN_PORTFOLIO_ID);

  return <OwnEvidenceList list={list} />;
}
