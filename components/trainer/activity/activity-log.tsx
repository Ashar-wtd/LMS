import { Suspense } from "react";
import { ActivityFiltersForm } from "@/components/trainer/activity/activity-filters";
import { RecordsPerPageSelect } from "@/components/trainer/reports/records-per-page-select";
import { ReportLink } from "@/components/trainer/reports/report-links";
import { ReportTable } from "@/components/trainer/reports/report-table";
import { AutoSubmitSelect } from "@/components/ui/auto-submit-select";
import { BackLink } from "@/components/ui/back-link";
import { NumberedPagination } from "@/components/ui/numbered-pagination";
import { Panel } from "@/components/ui/panel";
import { getLearnerPath } from "@/config/learner-portfolio";
import { formatDateTimeWithSeconds } from "@/lib/format";
import { paginate, parsePageNumber, parsePageSize } from "@/lib/pagination";
import type { ReportRow } from "@/lib/reports/types";
import { getParam, type SearchParams } from "@/lib/search-params";
import type { ActivityEntry, ActivityFilters } from "@/types/activity";

const FORM_ID = "activity-filters";
const HEADERS = ["Date/time", "Category", "Description", "Portfolio", "User"];

interface ActivityLogProps {
  title: string;
  /** Where the back arrow goes, and how it is read out. */
  backHref: string;
  backLabel: string;
  /** Address of this page, used to build the page-number links. */
  basePath: string;
  searchParams: Promise<SearchParams>;
  /** Loads the entries inside the chosen date range. */
  loadEntries: (filters: ActivityFilters) => Promise<ActivityEntry[]>;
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
          <ReportLink href={getLearnerPath(entry.portfolio.learnerId)}>
            {portfolioName}
          </ReportLink>
        ),
      },
      { text: entry.userName, content: entry.userName },
    ],
  };
}

/** Activity log page body: title with back arrow, date filter, table and paging. */
export function ActivityLog({
  title,
  backHref,
  backLabel,
  ...entriesProps
}: ActivityLogProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink href={backHref} label={backLabel} />
        <h1 className="text-xl font-bold text-neutral-900">{title}</h1>
      </div>

      {/* The filters come from the URL, which is only known per request. */}
      <Suspense
        fallback={
          <Panel title="Entries">
            <p className="text-sm text-neutral-500">Loading entries…</p>
          </Panel>
        }
      >
        <Entries {...entriesProps} />
      </Suspense>
    </div>
  );
}

async function Entries({
  basePath,
  searchParams,
  loadEntries,
}: Pick<ActivityLogProps, "basePath" | "searchParams" | "loadEntries">) {
  const params = await searchParams;
  const filters: ActivityFilters = {
    dateFrom: getParam(params, "dateFrom"),
    dateTo: getParam(params, "dateTo"),
  };
  const pageSize = parsePageSize(getParam(params, "pageSize"));

  const entries = await loadEntries(filters);
  const page = paginate(
    entries,
    parsePageNumber(getParam(params, "page")),
    pageSize,
  );
  const pageNumbers = Array.from(
    { length: page.pageCount },
    (_, index) => index + 1,
  );

  function getPageHref(pageNumber: number): string {
    const query = new URLSearchParams({
      ...filters,
      pageSize: String(pageSize),
      page: String(pageNumber),
    });
    return `${basePath}?${query}`;
  }

  return (
    <>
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

      <NumberedPagination page={page} getHref={getPageHref} />
    </>
  );
}
