import type { Metadata } from "next";
import { Suspense } from "react";
import { AimsPageHeader } from "@/components/trainer/learning-aims/aims-page-header";
import { LearnerUnits } from "@/components/trainer/learning-aims/unit-pages";
import { getAimUnits } from "@/lib/mock/learning-aims";

export const metadata: Metadata = {
  title: "Units",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function UnitsPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense fallback={<p className="text-sm text-neutral-500">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId } = await params;
  const aims = await getAimUnits(learnerId);

  return (
    <div className="space-y-4">
      <AimsPageHeader learnerId={learnerId} current="units" title="Units" />
      <LearnerUnits learnerId={learnerId} aims={aims} />
    </div>
  );
}
