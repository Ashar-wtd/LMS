import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LearnerPortfolioView } from "@/components/trainer/portfolio/learner-portfolio-view";
import { getLearnerPortfolio } from "@/lib/mock/learner-portfolio";

export const metadata: Metadata = {
  title: "Learner Portfolio",
};

interface LearnerPortfolioPageProps {
  params: Promise<{ learnerId: string }>;
}

export default function LearnerPortfolioPage({
  params,
}: LearnerPortfolioPageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading portfolio…</p>}
    >
      <Portfolio params={params} />
    </Suspense>
  );
}

async function Portfolio({ params }: LearnerPortfolioPageProps) {
  const { learnerId } = await params;
  const portfolio = await getLearnerPortfolio(learnerId);
  if (!portfolio) notFound();

  return <LearnerPortfolioView portfolio={portfolio} />;
}
