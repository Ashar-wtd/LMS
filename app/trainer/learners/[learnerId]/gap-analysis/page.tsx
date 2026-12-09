import type { Metadata } from "next";
import { Suspense } from "react";
import { GapAnalysisView } from "@/components/trainer/progress/gap-analysis-view";

export const metadata: Metadata = {
  title: "Gap Analysis",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function GapAnalysisPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense fallback={<p className="text-sm text-neutral-500">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId } = await params;
  return <GapAnalysisView learnerId={learnerId} />;
}
