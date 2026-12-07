import type { Metadata } from "next";
import { Suspense } from "react";
import { ActivityLog } from "@/components/trainer/activity/activity-log";
import { getLearnerPath } from "@/config/learner-portfolio";
import { getLearnerActivity } from "@/lib/mock/learner-portfolio";
import type { SearchParams } from "@/lib/search-params";

export const metadata: Metadata = {
  title: "Activity Log",
};

interface LearnerActivityPageProps {
  params: Promise<{ learnerId: string }>;
  searchParams: Promise<SearchParams>;
}

export default function LearnerActivityPage(props: LearnerActivityPageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading activity…</p>}
    >
      <LearnerActivity {...props} />
    </Suspense>
  );
}

async function LearnerActivity({
  params,
  searchParams,
}: LearnerActivityPageProps) {
  const { learnerId } = await params;

  return (
    <ActivityLog
      title="Activity Log"
      backHref={getLearnerPath(learnerId)}
      backLabel="Back to learner portfolio"
      basePath={getLearnerPath(learnerId, "activity")}
      searchParams={searchParams}
      loadEntries={(filters) => getLearnerActivity(learnerId, filters)}
    />
  );
}
