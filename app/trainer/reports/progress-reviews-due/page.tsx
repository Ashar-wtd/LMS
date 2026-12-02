import type { Metadata } from "next";
import { Suspense } from "react";
import { ProgressReviewTable } from "@/components/trainer/reports/progress-review-table";
import { RecordsPerPageSelect } from "@/components/trainer/reports/records-per-page-select";
import {
  CriteriaSelectField,
  ReportCriteriaForm,
  type CriteriaOption,
} from "@/components/trainer/reports/report-criteria-form";
import { ReportPagination } from "@/components/trainer/reports/report-pagination";
import { ReportToolbar } from "@/components/trainer/reports/report-toolbar";
import { Panel } from "@/components/ui/panel";
import {
  getProgressReviewFilterOptions,
  getProgressReviewsDue,
} from "@/lib/mock/reports";
import { paginate, parsePageNumber, parsePageSize } from "@/lib/pagination";
import {
  parseProgressReviewFilters,
  SHOW_ARCHIVED_VALUE,
  toProgressReviewQuery,
} from "@/lib/progress-review-report";
import { getParam, type SearchParams } from "@/lib/search-params";
import type { ReportOption } from "@/types/reports";

const TITLE = "Progress Reviews Due";
const BASE_PATH = "/trainer/reports/progress-reviews-due";
const FORM_ID = "report-criteria";

export const metadata: Metadata = {
  title: TITLE,
};

interface ReportPageProps {
  searchParams: Promise<SearchParams>;
}

/** Dropdown options: an "any" choice first, then one per item. */
function toOptions(anyLabel: string, items: ReportOption[]): CriteriaOption[] {
  return [
    { value: "", label: anyLabel },
    ...items.map((item) => ({ value: item.id, label: item.name })),
  ];
}

export default function ProgressReviewsDuePage({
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
  const filters = parseProgressReviewFilters(params);
  const pageSize = parsePageSize(getParam(params, "pageSize"));

  const [reviews, options] = await Promise.all([
    getProgressReviewsDue(filters),
    getProgressReviewFilterOptions(),
  ]);
  const page = paginate(
    reviews,
    parsePageNumber(getParam(params, "page")),
    pageSize,
  );

  /** Query string holding the current criteria, plus anything in `extra`. */
  function buildQuery(extra: Record<string, string> = {}): string {
    return new URLSearchParams({
      ...toProgressReviewQuery(filters),
      ...extra,
    }).toString();
  }

  return (
    <Panel
      title={TITLE}
      headingLevel="h1"
      action={<RecordsPerPageSelect formId={FORM_ID} value={pageSize} />}
    >
      <div className="space-y-4">
        <ReportCriteriaForm id={FORM_ID}>
          <CriteriaSelectField
            name="reportGroup"
            label="Report Groups:"
            defaultValue={filters.reportGroupId}
            options={toOptions("Select report group", options.reportGroups)}
          />
          <CriteriaSelectField
            name="learner"
            label="Learner:"
            defaultValue={filters.showArchived ? SHOW_ARCHIVED_VALUE : ""}
            options={[
              { value: "", label: "Hide Archived" },
              { value: SHOW_ARCHIVED_VALUE, label: "Show Archived" },
            ]}
          />
          <CriteriaSelectField
            name="cohort"
            label="Cohort:"
            defaultValue={filters.cohortId}
            options={toOptions("Show All", options.cohorts)}
          />
          <CriteriaSelectField
            name="workplace"
            label="Workplace:"
            defaultValue={filters.workplaceId}
            options={toOptions("Select a workplace", options.workplaces)}
          />
          <CriteriaSelectField
            name="tutor"
            label="Tutor:"
            defaultValue={filters.tutorId}
            options={toOptions("All Tutors", options.tutors)}
          />
          {/* TODO: add the completion date options and filter by them. */}
          <CriteriaSelectField
            name="completion"
            label="Completion date:"
            defaultValue=""
            options={[{ value: "", label: "Show All" }]}
          />
        </ReportCriteriaForm>

        <ReportToolbar
          page={page}
          exportHref={`${BASE_PATH}/export?${buildQuery()}`}
        />

        <ProgressReviewTable reviews={page.items} />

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
