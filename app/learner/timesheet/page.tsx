import type { Metadata } from "next";
import { TimesheetView } from "@/components/trainer/timesheets/timesheet-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Timesheets",
};

export default function LearnerTimesheetPage() {
  return <TimesheetView learnerId={OWN_PORTFOLIO_ID} />;
}
