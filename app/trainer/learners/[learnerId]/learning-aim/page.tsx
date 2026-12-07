import type { Metadata } from "next";
import { Suspense } from "react";
import { AimsEditor } from "@/components/trainer/learning-aims/aims-editor";
import { AimsPageHeader } from "@/components/trainer/learning-aims/aims-page-header";
import { getLearnerPath } from "@/config/learner-portfolio";
import { getLearnerAims } from "@/lib/mock/learning-aims";

export const metadata: Metadata = {
  title: "Learning aims",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function LearningAimsPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense fallback={<p className="text-sm text-neutral-500">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId } = await params;
  const data = await getLearnerAims(learnerId);

  return (
    <div className="space-y-4">
      <AimsPageHeader
        learnerId={learnerId}
        current="aims"
        title="Learning aims"
      />
      <AimsEditor
        data={data}
        cancelHref={getLearnerPath(learnerId, "manage")}
      />
    </div>
  );
}
