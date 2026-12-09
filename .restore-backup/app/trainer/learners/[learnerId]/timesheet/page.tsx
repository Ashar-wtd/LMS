import type { Metadata } from "next";
import { Suspense } from "react";
import { TimesheetManager } from "@/components/trainer/timesheets/timesheet-manager";
import { getLearnerPath } from "@/config/learner-portfolio";
import { getLearnerTimesheet } from "@/lib/mock/timesheets";

export const metadata: Metadata = {
  title: "Timesheets",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function TimesheetPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading timesheet…</p>}
    >
      <Timesheet params={params} />
    </Suspense>
  );
}

async function Timesheet({ params }: PageProps) {
  const { learnerId } = await params;
  const timesheet = await getLearnerTimesheet(learnerId);

  return (
    <TimesheetManager
      timesheet={timesheet}
      backHref={getLearnerPath(learnerId)}
    />
  );
}
