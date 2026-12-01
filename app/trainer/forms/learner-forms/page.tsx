import type { Metadata } from "next";
import { Suspense } from "react";
import { InstanceFilters } from "@/components/trainer/forms/instance-filters";
import { InstanceTable } from "@/components/trainer/forms/instance-table";
import { Panel } from "@/components/ui/panel";
import {
  getFormInstanceFilterOptions,
  getFormInstances,
} from "@/lib/mock/learner-forms";
import { getParam, type SearchParams } from "@/lib/search-params";
import type { FormInstanceFilters } from "@/types/learner-forms";

export const metadata: Metadata = {
  title: "Learner Forms",
};

const BASE_PATH = "/trainer/forms/learner-forms";

interface LearnerFormsPageProps {
  searchParams: Promise<SearchParams>;
}

export default function LearnerFormsPage({
  searchParams,
}: LearnerFormsPageProps) {
  return (
    <>
      <h1 className="sr-only">Learner Forms</h1>

      <Panel title="Instances">
        {/*
          The filters come from the URL, which is only known per request.
          Suspense lets the rest of the page render straight away.
        */}
        <Suspense
          fallback={<p className="text-sm text-neutral-500">Loading forms…</p>}
        >
          <Instances searchParams={searchParams} />
        </Suspense>
      </Panel>
    </>
  );
}

/** Filter bar and table for the filters in the URL. */
async function Instances({ searchParams }: LearnerFormsPageProps) {
  const params = await searchParams;
  const filters: FormInstanceFilters = {
    dateFrom: getParam(params, "dateFrom"),
    dateTo: getParam(params, "dateTo"),
    formId: getParam(params, "formId"),
    cohortId: getParam(params, "cohortId"),
    learnerId: getParam(params, "learnerId"),
  };

  const [instances, options] = await Promise.all([
    getFormInstances(filters),
    getFormInstanceFilterOptions(),
  ]);

  return (
    <div className="space-y-5">
      <InstanceFilters filters={filters} options={options} />
      <InstanceTable instances={instances} basePath={BASE_PATH} />
    </div>
  );
}
