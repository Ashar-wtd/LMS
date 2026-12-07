import type { Metadata } from "next";
import { Suspense } from "react";
import { GapAnalysis } from "@/components/trainer/progress/gap-analysis";
import { BackLink } from "@/components/ui/back-link";
import { getLearnerPath } from "@/config/learner-portfolio";
import { getGapAnalysis } from "@/lib/mock/progress";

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
  const tree = await getGapAnalysis(learnerId);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink
          href={getLearnerPath(learnerId, "progress")}
          label="Back to learner portfolio"
        />
        <h1 className="text-xl font-bold text-neutral-900">Gap Analysis</h1>
      </div>

      <GapAnalysis tree={tree} />
    </div>
  );
}
