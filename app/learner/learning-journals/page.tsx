import type { Metadata } from "next";
import { LearningJournals } from "@/components/learner/journals/learning-journals";
import { getLearnerPath, OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";
import { getOwnJournals } from "@/lib/mock/journals";

export const metadata: Metadata = {
  title: "Learning Journals",
};

export default async function LearningJournalsPage() {
  const data = await getOwnJournals();

  return (
    <LearningJournals
      data={data}
      timesheetHref={getLearnerPath(OWN_PORTFOLIO_ID, "timesheet")}
    />
  );
}
