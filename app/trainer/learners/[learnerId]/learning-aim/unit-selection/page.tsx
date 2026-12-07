import type { Metadata } from "next";
import { Suspense } from "react";
import { AimsPageHeader } from "@/components/trainer/learning-aims/aims-page-header";
import { LearnerUnitSelection } from "@/components/trainer/learning-aims/unit-pages";
import { getUnitSelections } from "@/lib/mock/learning-aims";

export const metadata: Metadata = {
  title: "Unit Selection",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function UnitSelectionPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense fallback={<p className="text-sm text-neutral-500">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId } = await params;
  const selections = await getUnitSelections(learnerId);

  return (
    <div className="space-y-4">
      <AimsPageHeader
        learnerId={learnerId}
        current="selection"
        title="Unit Selection"
      />
      <LearnerUnitSelection learnerId={learnerId} selections={selections} />
    </div>
  );
}
