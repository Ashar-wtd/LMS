import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SquareCheck } from "lucide-react";
import { RecordsPerPageSelect } from "@/components/trainer/reports/records-per-page-select";
import { AutoSubmitSelect } from "@/components/ui/auto-submit-select";
import { smallButtonClass } from "@/components/ui/button-styles";
import { Panel } from "@/components/ui/panel";
import { SearchField } from "@/components/ui/search-field";
import { FORM_PATHS } from "@/config/trainer-forms";
import { readListParams } from "@/lib/list-page";
import { getWrittenQuestionForms } from "@/lib/mock/templates";
import { getParam, type SearchParams } from "@/lib/search-params";
import type {
  WrittenQuestionForm,
  WrittenQuestionMethod,
} from "@/types/templates";

const FORM_ID = "written-question-filters";

const METHODS: { value: WrittenQuestionMethod; label: string; help: string }[] =
  [
    {
      value: "written-questions",
      label: "Written questions",
      help: "Written Questions: Choose this method to create a bank of written questions where learners can answer each question directly into the eportfolio",
    },
    {
      value: "cross-mapping",
      label: "Cross-mapping",
      help: "Cross-mapping: Select this method to create a single question that will score multiple criteria against an activity that will not be answered directly into the eportfolio. The space for entering the answer can be used for signposting where the evidence can be found elsewhere.",
    },
  ];

export const metadata: Metadata = {
  title: "Written Questions",
};

interface PageProps {
  searchParams: Promise<SearchParams>;
}

export default function WrittenQuestionsPage({ searchParams }: PageProps) {
  return (
    <Panel
      title="Written Questions"
      headingLevel="h1"
      action={
        <Link
          href={`${FORM_PATHS.writtenQuestions}/new`}
          className={smallButtonClass}
        >
          Create new learning activity
        </Link>
      }
    >
      <div className="space-y-4">
        <ul className="space-y-2">
          {METHODS.map((method) => (
            <li
              key={method.value}
              className="flex items-start gap-2 text-xs text-neutral-900"
            >
              <SquareCheck
                className="size-4 shrink-0 text-green-600"
                aria-hidden="true"
              />
              {method.help}
            </li>
          ))}
        </ul>

        {/* The filters come from the URL, which is only known per request. */}
        <Suspense
          fallback={<p className="text-sm text-neutral-500">Loading forms…</p>}
        >
          <FormLists searchParams={searchParams} />
        </Suspense>
      </div>
    </Panel>
  );
}

async function FormLists({ searchParams }: PageProps) {
  const params = await searchParams;
  const { search, pageSize } = readListParams(params);
  const method = getParam(params, "method") || METHODS[0].value;

  // TODO: pass the search text, method and page size to the API.
  const { tutorForms, centreForms } = await getWrittenQuestionForms();

  return (
    <>
      {/* A plain GET form: every control below belongs to it by its id. */}
      <form id={FORM_ID} method="get" />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <RecordsPerPageSelect formId={FORM_ID} value={pageSize} />
          <SearchField
            formId={FORM_ID}
            label="Search Text"
            defaultValue={search}
          />
        </div>
        <AutoSubmitSelect
          formId={FORM_ID}
          name="method"
          label="Select method:"
          value={method}
          options={METHODS.map(({ value, label }) => ({ value, label }))}
        />
      </div>

      <FormList title="Tutor Written Questions" forms={tutorForms} />
      <FormList title="Centre Written Questions" forms={centreForms} />
    </>
  );
}

function FormList({
  title,
  forms,
}: {
  title: string;
  forms: WrittenQuestionForm[];
}) {
  return (
    <section>
      <h2 className="text-sm font-semibold text-neutral-900">{title}</h2>
      {forms.length === 0 ? (
        <p className="mt-2 text-xs text-neutral-500">There are no forms!</p>
      ) : (
        <ul className="mt-2 space-y-1.5 text-xs text-neutral-900">
          {forms.map((form) => (
            <li key={form.id}>{form.name}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
