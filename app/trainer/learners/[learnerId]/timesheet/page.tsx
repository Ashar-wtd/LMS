import type { Metadata } from "next";
import { Suspense } from "react";
import { TimesheetView } from "@/components/trainer/timesheets/timesheet-view";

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
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId } = await params;
  return <TimesheetView learnerId={learnerId} />;
}
