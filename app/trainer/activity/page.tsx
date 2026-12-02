import type { Metadata } from "next";
import { Suspense } from "react";
import { ActivityFiltersForm } from "@/components/trainer/activity/activity-filters";
import { RecordsPerPageSelect } from "@/components/trainer/reports/records-per-page-select";
import { ReportLink } from "@/components/trainer/reports/report-links";
import { ReportTable } from "@/components/trainer/reports/report-table";
import { AutoSubmitSelect } from "@/components/ui/auto-submit-select";
import { BackLink } from "@/components/ui/back-link";
import { Panel } from "@/components/ui/panel";
import { formatDateTimeWithSeconds } from "@/lib/format";
import { getMyActivity } from "@/lib/mock/activity";
import { paginate, parsePageNumber, parsePageSize } from "@/lib/pagination";
import type { ReportRow } from "@/lib/reports/types";
import { getParam, type SearchParams } from "@/lib/search-params";
import type { ActivityEntry, ActivityFilters } from "@/types/activity";

const FORM_ID = "activity-filters";
const HEADERS = ["Date/time", "Category", "Description", "Portfolio", "User"];

export const metadata: Metadata = {
  title: "My Activity Log",
};

interface ActivityPageProps {
  searchParams: Promise<SearchParams>;
}

function toRow(entry: ActivityEntry): ReportRow {
  const date = formatDateTimeWithSeconds(entry.occurredAt);
  const portfolioName = entry.portfolio?.learnerName ?? "";

  return {
    key: entry.id,
    cells: [
      { text: date, content: date },
      { text: entry.category, content: entry.category },
      { text: entry.description, content: entry.description },
      {
        text: portfolioName,
        content: entry.portfolio && (
          // TODO: point this at the real portfolio page.
          <ReportLink href={`/trainer/learners/${entry.portfolio.learnerId}`}>
            {portfolioName}
          </ReportLink>
        ),
      },
      { text: entry.userName, content: entry.userName },
    ],
  };
}

export default function MyActivityPage({ searchParams }: ActivityPageProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink href="/trainer/dashboard" label="Back to dashboard" />
        <h1 className="text-xl font-bold text-neutral-900">My Activity Log</h1>
      </div>

      {/* The filters come from the URL, which is only known per request. */}
      <Suspense
        fallback={
          <Panel title="Entries">
            <p className="text-sm text-neutral-500">Loading entries…</p>
          </Panel>
        }
      >
        <Entries searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Entries({ searchParams }: ActivityPageProps) {
  const params = await searchParams;
  const filters: ActivityFilters = {
    dateFrom: getParam(params, "dateFrom"),
    dateTo: getParam(params, "dateTo"),
  };
  const pageSize = parsePageSize(getParam(params, "pageSize"));

  const entries = await getMyActivity(filters);
  const page = paginate(
    entries,
    parsePageNumber(getParam(params, "page")),
    pageSize,
  );
  const pageNumbers = Array.from(
    { length: page.pageCount },
    (_, index) => index + 1,
  );

  return (
    <Panel
      title="Entries"
      afterTitle={
        <AutoSubmitSelect
          // Remounts when the page changes, so the select shows the right page.
          key={page.page}
          formId={FORM_ID}
          name="page"
          label="Page number:"
          value={page.page}
          options={pageNumbers}
        />
      }
      action={<RecordsPerPageSelect formId={FORM_ID} value={pageSize} />}
    >
      <div className="space-y-4">
        <ActivityFiltersForm id={FORM_ID} filters={filters} />
        <ReportTable headers={HEADERS} rows={page.items.map(toRow)} />
      </div>
    </Panel>
  );
}
