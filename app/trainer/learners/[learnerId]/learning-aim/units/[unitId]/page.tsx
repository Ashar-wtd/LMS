import type { Metadata } from "next";
import { Suspense } from "react";
import { UnitView } from "@/components/trainer/units/unit-view";

export const metadata: Metadata = {
  title: "Unit Outcomes and Criteria",
};

interface PageProps {
  params: Promise<{ learnerId: string; unitId: string }>;
}

export default function LearnerUnitPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense fallback={<p className="text-sm text-neutral-500">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId, unitId } = await params;
  return <UnitView learnerId={learnerId} unitId={unitId} />;
}
