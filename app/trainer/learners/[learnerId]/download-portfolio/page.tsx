import type { Metadata } from "next";
import { Suspense } from "react";
import { DownloadPortfolioView } from "@/components/trainer/witnesses/download-portfolio-view";

export const metadata: Metadata = {
  title: "Download Portfolio",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function DownloadPortfolioPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense fallback={<p className="text-sm text-neutral-500">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId } = await params;
  return <DownloadPortfolioView learnerId={learnerId} />;
}
