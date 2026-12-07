import type { Metadata } from "next";
import { ActivityLog } from "@/components/trainer/activity/activity-log";
import { getMyActivity } from "@/lib/mock/activity";
import type { SearchParams } from "@/lib/search-params";

export const metadata: Metadata = {
  title: "My Activity Log",
};

interface MyActivityPageProps {
  searchParams: Promise<SearchParams>;
}

export default function MyActivityPage({ searchParams }: MyActivityPageProps) {
  return (
    <ActivityLog
      title="My Activity Log"
      backHref="/trainer/dashboard"
      backLabel="Back to dashboard"
      basePath="/trainer/activity"
      searchParams={searchParams}
      loadEntries={getMyActivity}
    />
  );
}
