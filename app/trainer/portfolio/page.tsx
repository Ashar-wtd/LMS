import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LearnerActivityForm } from "@/components/trainer/learner-activity-form";
import { Panel } from "@/components/ui/panel";
import { getLearnerPath } from "@/config/learner-portfolio";
import { findLearnerId } from "@/lib/mock/learner-portfolio";
import { getParam, type SearchParams } from "@/lib/search-params";
import type { CohortOption } from "@/types/cohort";

export const metadata: Metadata = {
  title: "View Portfolio",
};

// TODO: load the trainer's cohorts from the API.
const cohorts: CohortOption[] = [];

interface PortfolioSearchPageProps {
  searchParams: Promise<SearchParams>;
}

/**
 * Where "View Portfolio" sends the cohort and learner the trainer typed.
 * It opens the matching learner's portfolio, or asks again when nobody matches.
 */
export default function PortfolioSearchPage({
  searchParams,
}: PortfolioSearchPageProps) {
  return (
    <Panel title="Learner's Activity" headingLevel="h1">
      <Suspense
        fallback={<p className="text-sm text-neutral-500">Finding learner…</p>}
      >
        <PortfolioSearch searchParams={searchParams} />
      </Suspense>
    </Panel>
  );
}

async function PortfolioSearch({ searchParams }: PortfolioSearchPageProps) {
  const params = await searchParams;
  const search = getParam(params, "learner");

  const learnerId = await findLearnerId(search);
  if (learnerId) redirect(getLearnerPath(learnerId));

  return (
    <div className="space-y-4">
      <LearnerActivityForm
        cohorts={cohorts}
        action="/trainer/portfolio"
        defaultCohortId={getParam(params, "cohort")}
        defaultLearner={search}
      />
      <p role="status" className="text-sm text-neutral-700">
        {search.trim()
          ? `No learner found for “${search.trim()}”. Check the name and try again.`
          : "Enter a learner's name to view their portfolio."}
      </p>
    </div>
  );
}
