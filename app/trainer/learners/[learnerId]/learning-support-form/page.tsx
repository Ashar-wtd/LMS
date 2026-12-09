import type { Metadata } from "next";
import { Suspense } from "react";
import { LearningSupportView } from "@/components/trainer/learning-support/learning-support-view";

export const metadata: Metadata = {
  title: "Learning Support Form",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function LearningSupportFormPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading form…</p>}
    >
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId } = await params;
  return <LearningSupportView learnerId={learnerId} />;
}
