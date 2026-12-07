import type { Metadata } from "next";
import { Suspense } from "react";
import { DownloadPortfolio } from "@/components/trainer/witnesses/download-portfolio";
import { BackLink } from "@/components/ui/back-link";
import { getLearnerPath } from "@/config/learner-portfolio";
import { getPortfolioDownloadInfo } from "@/lib/mock/witnesses";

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
      <Download params={params} />
    </Suspense>
  );
}

async function Download({ params }: PageProps) {
  const { learnerId } = await params;
  const info = await getPortfolioDownloadInfo(learnerId);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink
          href={getLearnerPath(learnerId, "manage")}
          label="Back to learner portfolio"
        />
        <h1 className="text-xl font-bold text-neutral-900">
          Download Portfolio
        </h1>
      </div>

      <DownloadPortfolio info={info} />
    </div>
  );
}
