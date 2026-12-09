import type { Metadata } from "next";
import { Suspense } from "react";
import { EvidenceView } from "@/components/trainer/evidence/evidence-view";

export const metadata: Metadata = {
  title: "Learning Activity Evidence",
};

interface LearningActivityEvidencePageProps {
  params: Promise<{ learnerId: string }>;
}

export default function LearningActivityEvidencePage({
  params,
}: LearningActivityEvidencePageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading evidence…</p>}
    >
      <Evidence params={params} />
    </Suspense>
  );
}

async function Evidence({ params }: LearningActivityEvidencePageProps) {
  const { learnerId } = await params;
  return <EvidenceView learnerId={learnerId} />;
}
