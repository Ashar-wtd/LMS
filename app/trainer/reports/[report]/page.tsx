import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RecordsPerPageSelect } from "@/components/trainer/reports/records-per-page-select";
import { ReportCriteriaFields } from "@/components/trainer/reports/report-criteria-fields";
import { ReportCriteriaForm } from "@/components/trainer/reports/report-criteria-form";
import { ReportPagination } from "@/components/trainer/reports/report-pagination";
import { ReportTable } from "@/components/trainer/reports/report-table";
import { ReportToolbar } from "@/components/trainer/reports/report-toolbar";
import { Panel } from "@/components/ui/panel";
import { getReportFilterOptions } from "@/lib/mock/reports";
import { paginate, parsePageNumber, parsePageSize } from "@/lib/pagination";
import { readCriteria } from "@/lib/reports/read-criteria";
import { getReport, REPORTS, REPORTS_BASE_PATH } from "@/lib/reports/registry";
import { getParam, type SearchParams } from "@/lib/search-params";

const FORM_ID = "report-criteria";

interface ReportPageProps {
  params: Promise<{ report: string }>;
  searchParams: Promise<SearchParams>;
}

/** One page serves every report in lib/reports/registry.ts. */
export function generateStaticParams() {
  return REPORTS.map((report) => ({ report: report.slug }));
}

export async function generateMetadata({
  params,
}: ReportPageProps): Promise<Metadata> {
  const { report: slug } = await params;
  return { title: getReport(slug)?.title ?? "Report" };
}

export default function ReportPage(props: ReportPageProps) {
  return (
    // The criteria come from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading report…</p>}
    >
      <Report {...props} />
    </Suspense>
  );
}

async function Report({ params, searchParams }: ReportPageProps) {
  const [{ report: slug }, query] = await Promise.all([params, searchParams]);
  const report = getReport(slug);
  if (!report) notFound();

  const criteria = readCriteria(report, query);
  const pageSize = parsePageSize(getParam(query, "pageSize"));

  const [rows, options] = await Promise.all([
    report.getRows(criteria),
    getReportFilterOptions(),
  ]);
  const page = paginate(
    rows,
    parsePageNumber(getParam(query, "page")),
    pageSize,
  );

  const basePath = `${REPORTS_BASE_PATH}/${report.slug}`;

  /** Query string holding the current criteria, plus anything in `extra`. */
  function buildQuery(extra: Record<string, string> = {}): string {
    return new URLSearchParams({ ...criteria, ...extra }).toString();
  }

  return (
    <Panel
      title={report.title}
      headingLevel="h1"
      action={<RecordsPerPageSelect formId={FORM_ID} value={pageSize} />}
    >
      <div className="space-y-4">
        <ReportCriteriaForm id={FORM_ID}>
          <ReportCriteriaFields
            criteria={report.criteria}
            values={criteria}
            options={options}
          />
        </ReportCriteriaForm>

        <ReportToolbar
          page={page}
          exportHref={`${basePath}/export?${buildQuery()}`}
        />

        <ReportTable headers={report.headers} rows={page.items} />

        <ReportPagination
          page={page}
          getHref={(pageNumber) =>
            `${basePath}?${buildQuery({
              pageSize: String(pageSize),
              page: String(pageNumber),
            })}`
          }
        />
      </div>
    </Panel>
  );
}
