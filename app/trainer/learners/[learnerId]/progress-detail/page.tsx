import type { Metadata } from "next";
import { Suspense } from "react";
import { ProgressOverviewView } from "@/components/trainer/progress/progress-overview-view";

export const metadata: Metadata = {
  title: "Progress",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function ProgressDetailPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading progress…</p>}
    >
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId } = await params;
  return <ProgressOverviewView learnerId={learnerId} />;
}
