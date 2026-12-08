import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProgressUnitDetails } from "@/components/trainer/progress/progress-unit-details";
import { BackLink } from "@/components/ui/back-link";
import { getProgressDetailPath } from "@/config/learner-portfolio";
import { getProgressUnit } from "@/lib/mock/progress";

export const metadata: Metadata = {
  title: "Progress Unit Details",
};

interface PageProps {
  params: Promise<{ learnerId: string; unitId: string }>;
}

export default function ProgressUnitPage({ params }: PageProps) {
  return (
    // The learner and unit come from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading unit…</p>}
    >
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId, unitId } = await params;
  const unit = await getProgressUnit(learnerId, unitId);
  if (!unit) notFound();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink
          href={getProgressDetailPath(learnerId)}
          label="Back to progress"
        />
        <h1 className="text-xl font-bold text-neutral-900">
          Progress Unit Details
        </h1>
      </div>

      {/* The key gives each unit its own comments box and open tab. */}
      <ProgressUnitDetails key={unit.id} learnerId={learnerId} unit={unit} />
    </div>
  );
}
