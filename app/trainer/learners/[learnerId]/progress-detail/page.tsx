import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProgressOverviewBoard } from "@/components/trainer/progress/progress-overview";
import { getLearnerPortfolio } from "@/lib/mock/learner-portfolio";
import { getProgressOverview } from "@/lib/mock/progress";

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
  const [portfolio, overview] = await Promise.all([
    getLearnerPortfolio(learnerId),
    getProgressOverview(learnerId),
  ]);
  if (!portfolio) notFound();

  return (
    <ProgressOverviewBoard
      learnerId={learnerId}
      overallPercent={portfolio.progressPercent}
      overview={overview}
    />
  );
}
