import { TimesheetManager } from "@/components/trainer/timesheets/timesheet-manager";
import {
  getLearnerPath,
  isOwnPortfolio,
  LEARNING_JOURNALS_PATH,
} from "@/config/learner-portfolio";
import { getLearnerTimesheet } from "@/lib/mock/timesheets";

interface TimesheetViewProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
}

/**
 * A learner's timesheet. Shared by the trainer's and the learner's portal.
 * The learner opens it from their learning journals and cannot change the
 * programme's off-the-job figures or add entries here.
 */
export async function TimesheetView({ learnerId }: TimesheetViewProps) {
  const timesheet = await getLearnerTimesheet(learnerId);
  const isOwn = isOwnPortfolio(learnerId);

  return (
    <TimesheetManager
      timesheet={timesheet}
      backHref={isOwn ? LEARNING_JOURNALS_PATH : getLearnerPath(learnerId)}
      backLabel={
        isOwn ? "Back to learning journals" : "Back to learner portfolio"
      }
      canManage={!isOwn}
    />
  );
}
