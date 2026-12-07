import type { Metadata } from "next";
import { Suspense } from "react";
import { RecordsPerPageSelect } from "@/components/trainer/reports/records-per-page-select";
import { ReportTable } from "@/components/trainer/reports/report-table";
import { TemplateListActions } from "@/components/trainer/templates/template-list-actions";
import { AutoSubmitSelect } from "@/components/ui/auto-submit-select";
import { NumberedPagination } from "@/components/ui/numbered-pagination";
import { Panel } from "@/components/ui/panel";
import { SearchField } from "@/components/ui/search-field";
import { FORM_PATHS, getActivityTemplatePath } from "@/config/trainer-forms";
import { createPageHref, readListParams } from "@/lib/list-page";
import {
  getLearningActivityTemplates,
  getLearningAims,
  getQualificationTemplates,
} from "@/lib/mock/templates";
import { paginate } from "@/lib/pagination";
import type { ReportRow } from "@/lib/reports/types";
import { getParam, type SearchParams } from "@/lib/search-params";
import type {
  LearningActivityTemplateSummary,
  NamedOption,
} from "@/types/templates";

const FORM_ID = "template-filters";
const HEADERS = [
  "Centre Template Name",
  "Applies to Learning Aim(s)",
  "Learning Activity Method",
  "Action",
];

export const metadata: Metadata = {
  title: "Learning Activity Templates",
};

interface PageProps {
  searchParams: Promise<SearchParams>;
}

/** Dropdown options: an "all" choice first, then one per item. */
function toOptions(allLabel: string, items: NamedOption[]) {
  return [
    { value: "", label: allLabel },
    ...items.map(({ id, name }) => ({ value: id, label: name })),
  ];
}

function toRow(template: LearningActivityTemplateSummary): ReportRow {
  return {
    key: template.id,
    cells: [
      {
        text: template.centreTemplateName,
        content: template.centreTemplateName,
      },
      { text: template.learningAim.name, content: template.learningAim.name },
      { text: template.method, content: template.method },
      {
        text: "",
        content: (
          <TemplateListActions
            name={template.centreTemplateName}
            viewHref={getActivityTemplatePath(template.id)}
            assignHref={getActivityTemplatePath(template.id, "assign")}
          />
        ),
      },
    ],
  };
}

export default function LearningActivityTemplatesPage({
  searchParams,
}: PageProps) {
  return (
    <>
      <h1 className="sr-only">Learning Activity Templates</h1>
      <Panel title="Instances">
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
  const params = await searchParams;
  const { search, pageSize, pageNumber } = readListParams(params);
  const learningAimId = getParam(params, "aim");
  const qualificationTemplateId = getParam(params, "qualification");

  const [templates, learningAims, qualificationTemplates] = await Promise.all([
    getLearningActivityTemplates({
      learningAimId,
      qualificationTemplateId,
      search,
    }),
    getLearningAims(),
    getQualificationTemplates(),
  ]);
  const page = paginate(templates, pageNumber, pageSize);

  return (
    <div className="space-y-4">
      {/* A plain GET form: every control below belongs to it by its id. */}
      <form id={FORM_ID} method="get" />

      <div className="flex flex-wrap gap-4">
        <AutoSubmitSelect
          stacked
          formId={FORM_ID}
          name="aim"
          label="Filter templates by learning aim :"
          value={learningAimId}
          options={toOptions("All Standards", learningAims)}
        />
        <AutoSubmitSelect
          stacked
          formId={FORM_ID}
          name="qualification"
          label="Filter templates by qualification template :"
          value={qualificationTemplateId}
          options={toOptions(
            "All qualification templates",
            qualificationTemplates,
          )}
        />
      </div>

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
          getHref={createPageHref(FORM_PATHS.learningActivityTemplates, {
            aim: learningAimId,
            qualification: qualificationTemplateId,
            q: search,
            pageSize: String(pageSize),
          })}
        />
      </div>
    </div>
  );
}
