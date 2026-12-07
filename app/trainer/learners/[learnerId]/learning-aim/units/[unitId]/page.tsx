import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { UnitDetailView } from "@/components/trainer/units/unit-detail-view";
import { getLearningAimPath } from "@/config/learner-portfolio";
import { getLearnerUnit } from "@/lib/mock/learning-aims";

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
  const unit = await getLearnerUnit(unitId);
  if (!unit) notFound();

  return (
    <UnitDetailView
      unit={unit}
      backHref={getLearningAimPath(learnerId, "units")}
      backLabel="Back to units"
    />
  );
}
