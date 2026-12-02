import type { Metadata } from "next";
import { Suspense } from "react";
import { LearnerLoginTable } from "@/components/trainer/reports/learner-login-table";
import { RecordsPerPageSelect } from "@/components/trainer/reports/records-per-page-select";
import {
  CriteriaDateField,
  ReportCriteriaForm,
} from "@/components/trainer/reports/report-criteria-form";
import { ReportPagination } from "@/components/trainer/reports/report-pagination";
import { ReportToolbar } from "@/components/trainer/reports/report-toolbar";
import { Panel } from "@/components/ui/panel";
import { getLearnersLastLoggedIn } from "@/lib/mock/reports";
import { paginate, parsePageNumber, parsePageSize } from "@/lib/pagination";
import { getParam, type SearchParams } from "@/lib/search-params";
import type { ReportDateRange } from "@/types/reports";

const TITLE = "Learners Last Logged In";
const BASE_PATH = "/trainer/reports/learners-last-logged-in";
const FORM_ID = "report-criteria";

export const metadata: Metadata = {
  title: TITLE,
};

interface ReportPageProps {
  searchParams: Promise<SearchParams>;
}

export default function LearnersLastLoggedInPage({
  searchParams,
}: ReportPageProps) {
  return (
    // The criteria come from the URL, which is only known per request.
    <Suspense
      fallback={
        <Panel title={TITLE} headingLevel="h1">
          <p className="text-sm text-neutral-500">Loading report…</p>
        </Panel>
      }
    >
      <Report searchParams={searchParams} />
    </Suspense>
  );
}

async function Report({ searchParams }: ReportPageProps) {
  const params = await searchParams;
  const range: ReportDateRange = {
    dateFrom: getParam(params, "dateFrom"),
    dateTo: getParam(params, "dateTo"),
  };
  const pageSize = parsePageSize(getParam(params, "pageSize"));

  const records = await getLearnersLastLoggedIn(range);
  const page = paginate(
    records,
    parsePageNumber(getParam(params, "page")),
    pageSize,
  );

  /** Query string holding the current criteria, plus anything in `extra`. */
  function buildQuery(extra: Record<string, string> = {}): string {
    return new URLSearchParams({ ...range, ...extra }).toString();
  }

  return (
    <Panel
      title={TITLE}
      headingLevel="h1"
      action={<RecordsPerPageSelect formId={FORM_ID} value={pageSize} />}
    >
      <div className="space-y-4">
        <ReportCriteriaForm id={FORM_ID}>
          <CriteriaDateField
            name="dateFrom"
            label="Date from"
            defaultValue={range.dateFrom}
          />
          <CriteriaDateField
            name="dateTo"
            label="Date to"
            defaultValue={range.dateTo}
          />
        </ReportCriteriaForm>

        <ReportToolbar
          page={page}
          exportHref={`${BASE_PATH}/export?${buildQuery()}`}
        />

        <LearnerLoginTable records={page.items} />

        <ReportPagination
          page={page}
          getHref={(pageNumber) =>
            `${BASE_PATH}?${buildQuery({
              pageSize: String(pageSize),
              page: String(pageNumber),
            })}`
          }
        />
      </div>
    </Panel>
  );
}
