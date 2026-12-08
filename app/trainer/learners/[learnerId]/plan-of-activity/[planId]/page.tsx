import type { Metadata } from "next";
import { Suspense } from "react";
import { PlanView } from "@/components/trainer/visits/plan-view";

export const metadata: Metadata = {
  title: "Plan Of Activity/action",
};

interface PageProps {
  params: Promise<{ learnerId: string; planId: string }>;
}

export default function PlanPage({ params }: PageProps) {
  return (
    // The learner and the plan come from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading plan…</p>}
    >
      <Plan params={params} />
    </Suspense>
  );
}

async function Plan({ params }: PageProps) {
  const { learnerId, planId } = await params;
  return <PlanView learnerId={learnerId} planId={planId} />;
}
