import type { Metadata } from "next";
import { Suspense } from "react";
import { EvidenceManager } from "@/components/trainer/evidence/evidence-manager";
import { BackLink } from "@/components/ui/back-link";
import { getLearnerPath } from "@/config/learner-portfolio";
import { getLearnerEvidence } from "@/lib/mock/evidence";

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
  const { folders, items } = await getLearnerEvidence(learnerId);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink
          href={getLearnerPath(learnerId)}
          label="Back to learner portfolio"
        />
        <h1 className="text-xl font-bold text-neutral-900">
          Learning Activity Evidence
        </h1>
      </div>

      <EvidenceManager initialFolders={folders} initialItems={items} />
    </div>
  );
}
