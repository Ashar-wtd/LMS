import type { Metadata } from "next";
import { Suspense } from "react";
import { PortfolioPage } from "@/components/trainer/portfolio/portfolio-page";

export const metadata: Metadata = {
  title: "Learner Progress",
};

interface ProgressPortfolioPageProps {
  params: Promise<{ learnerId: string }>;
}

export default function ProgressPortfolioPage({
  params,
}: ProgressPortfolioPageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading portfolio…</p>}
    >
      <Portfolio params={params} />
    </Suspense>
  );
}

async function Portfolio({ params }: ProgressPortfolioPageProps) {
  const { learnerId } = await params;
  return <PortfolioPage learnerId={learnerId} activeTab="Progress" />;
}
