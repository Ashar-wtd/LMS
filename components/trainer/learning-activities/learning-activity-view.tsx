import { notFound } from "next/navigation";
import { LearningActivityEditor } from "@/components/trainer/learning-activities/learning-activity-editor";
import { getLearningActivity } from "@/lib/mock/learning-activities";

interface LearningActivityViewProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
  activityRef: string;
}

/** Loads one learning activity and shows it. Shared by the trainer's and the learner's portal. */
export async function LearningActivityView({
  learnerId,
  activityRef,
}: LearningActivityViewProps) {
  const activity = await getLearningActivity(learnerId, activityRef);
  if (!activity) notFound();

  return <LearningActivityEditor learnerId={learnerId} activity={activity} />;
}
