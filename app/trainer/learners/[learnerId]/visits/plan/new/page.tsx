import type { Metadata } from "next";
import { Suspense } from "react";
import { PlanForm } from "@/components/trainer/visits/plan-form";
import { BackLink } from "@/components/ui/back-link";
import { getLearnerPath } from "@/config/learner-portfolio";
import { getCriteriaTree } from "@/lib/mock/templates";
import {
  getCompletedCriteriaIds,
  getNewPlanDefaults,
  getPlanFormOptions,
} from "@/lib/mock/visits";

export const metadata: Metadata = {
  title: "Plan Of Activity/action",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function NewPlanPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading plan…</p>}
    >
      <NewPlan params={params} />
    </Suspense>
  );
}

async function NewPlan({ params }: PageProps) {
  const { learnerId } = await params;
  const visitsHref = getLearnerPath(learnerId, "visits");
  const [defaults, options, criteriaTree, completedCriteriaIds] =
    await Promise.all([
      getNewPlanDefaults(learnerId),
      getPlanFormOptions(),
      getCriteriaTree(),
      getCompletedCriteriaIds(learnerId),
    ]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink href={visitsHref} label="Back to visits" />
        <h1 className="text-xl font-bold text-neutral-900">
          Plan Of Activity/action
        </h1>
      </div>

      <PlanForm
        defaults={defaults}
        options={options}
        criteriaTree={criteriaTree}
        completedCriteriaIds={completedCriteriaIds}
        cancelHref={visitsHref}
      />
    </div>
  );
}
