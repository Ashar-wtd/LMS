import type { Metadata } from "next";
import { Suspense } from "react";
import { RecordsPerPageSelect } from "@/components/trainer/reports/records-per-page-select";
import { ReportTable } from "@/components/trainer/reports/report-table";
import { TemplateListActions } from "@/components/trainer/templates/template-list-actions";
import { NumberedPagination } from "@/components/ui/numbered-pagination";
import { Panel } from "@/components/ui/panel";
import { SearchField } from "@/components/ui/search-field";
import { FORM_PATHS, getPlanTemplatePath } from "@/config/trainer-forms";
import { createPageHref, readListParams } from "@/lib/list-page";
import { getPlanTemplates } from "@/lib/mock/templates";
import { paginate } from "@/lib/pagination";
import type { ReportRow } from "@/lib/reports/types";
import type { SearchParams } from "@/lib/search-params";
import type { PlanTemplateSummary } from "@/types/templates";

const FORM_ID = "plan-template-filters";
const HEADERS = [
  "Plan Of Activity/Action Template Name (Centre Ref)",
  "Plan Of Activity/action Name (Learner Ref)",
  "Action",
];

export const metadata: Metadata = {
  title: "Plan Of Activity/action Templates",
};

interface PageProps {
  searchParams: Promise<SearchParams>;
}

function toRow(template: PlanTemplateSummary): ReportRow {
  return {
    key: template.id,
    cells: [
      { text: template.centreName, content: template.centreName },
      { text: template.learnerName, content: template.learnerName },
      {
        text: "",
        content: (
          <TemplateListActions
            name={template.centreName}
            viewHref={getPlanTemplatePath(template.id)}
            assignHref={getPlanTemplatePath(template.id, "assign")}
          />
        ),
      },
    ],
  };
}

export default function PlanTemplatesPage({ searchParams }: PageProps) {
  return (
    <>
      <h1 className="sr-only">Plan Of Activity/action Templates</h1>
      <Panel title="Centre Templates">
        {/* The filters come from the URL, which is only known per request. */}
        <Suspense
          fallback={
            <p className="text-sm text-neutral-500">Loading templates…</p>
          }
        >
          <TemplateList searchParams={searchParams} />
        </Suspense>
      </Panel>
    </>
  );
}

async function TemplateList({ searchParams }: PageProps) {
  const { search, pageSize, pageNumber } = readListParams(await searchParams);
  const page = paginate(await getPlanTemplates(search), pageNumber, pageSize);

  return (
    <div className="space-y-4">
      {/* A plain GET form: every control below belongs to it by its id. */}
      <form id={FORM_ID} method="get" />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <RecordsPerPageSelect formId={FORM_ID} value={pageSize} />
        <SearchField
          formId={FORM_ID}
          label="Search for template"
          defaultValue={search}
        />
      </div>

      <ReportTable headers={HEADERS} rows={page.items.map(toRow)} />

      <div className="flex justify-center">
        <NumberedPagination
          page={page}
          getHref={createPageHref(FORM_PATHS.planTemplates, {
            q: search,
            pageSize: String(pageSize),
          })}
        />
      </div>
    </div>
  );
}
