import type { Metadata } from "next";
import { ActivityLog } from "@/components/trainer/activity/activity-log";
import { getLearnerPath, OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";
import { getLearnerActivity } from "@/lib/mock/learner-portfolio";
import type { SearchParams } from "@/lib/search-params";

export const metadata: Metadata = {
  title: "Activity Log",
};

interface PageProps {
  searchParams: Promise<SearchParams>;
}

export default function LearnerActivityPage({ searchParams }: PageProps) {
  return (
    <ActivityLog
      title="Activity Log"
      backHref={getLearnerPath(OWN_PORTFOLIO_ID)}
      backLabel="Back to dashboard"
      basePath={getLearnerPath(OWN_PORTFOLIO_ID, "activity")}
      searchParams={searchParams}
      loadEntries={(filters) => getLearnerActivity(OWN_PORTFOLIO_ID, filters)}
    />
  );
}
