import type { Metadata } from "next";
import { Suspense } from "react";
import { PortfolioPage } from "@/components/trainer/portfolio/portfolio-page";

export const metadata: Metadata = {
  title: "Learner Forms",
};

interface FormsPortfolioPageProps {
  params: Promise<{ learnerId: string }>;
}

export default function FormsPortfolioPage({
  params,
}: FormsPortfolioPageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading portfolio…</p>}
    >
      <Portfolio params={params} />
    </Suspense>
  );
}

async function Portfolio({ params }: FormsPortfolioPageProps) {
  const { learnerId } = await params;
  return <PortfolioPage learnerId={learnerId} activeTab="Forms" />;
}
