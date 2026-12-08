import type { Metadata } from "next";
import { Suspense } from "react";
import { PlanView } from "@/components/trainer/visits/plan-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Plan Of Activity/action",
};

interface PageProps {
  params: Promise<{ planId: string }>;
}

export default function LearnerPlanPage({ params }: PageProps) {
  return (
    // The plan comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading plan…</p>}
    >
      <Plan params={params} />
    </Suspense>
  );
}

async function Plan({ params }: PageProps) {
  const { planId } = await params;
  return <PlanView learnerId={OWN_PORTFOLIO_ID} planId={planId} />;
}
