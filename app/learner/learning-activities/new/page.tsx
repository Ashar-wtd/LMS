import type { Metadata } from "next";
import { StartLearningActivity } from "@/components/learner/learning-activities/start-learning-activity";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";
import { getNewLearningActivity } from "@/lib/mock/learning-activities";

export const metadata: Metadata = {
  title: "Start New Learning Activity",
};

export default async function StartLearningActivityPage() {
  const blank = await getNewLearningActivity(OWN_PORTFOLIO_ID);

  return <StartLearningActivity blank={blank} />;
}
