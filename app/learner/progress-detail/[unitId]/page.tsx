import type { Metadata } from "next";
import { Suspense } from "react";
import { ProgressUnitView } from "@/components/trainer/progress/progress-unit-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Progress Unit Details",
};

interface PageProps {
  params: Promise<{ unitId: string }>;
}

export default function LearnerProgressUnitPage({ params }: PageProps) {
  return (
    // What to show comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading unit…</p>}
    >
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { unitId } = await params;
  return <ProgressUnitView learnerId={OWN_PORTFOLIO_ID} unitId={unitId} />;
}
