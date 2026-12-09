import type { Metadata } from "next";
import { Suspense } from "react";
import { ProgressUnitView } from "@/components/trainer/progress/progress-unit-view";

export const metadata: Metadata = {
  title: "Progress Unit Details",
};

interface PageProps {
  params: Promise<{ learnerId: string; unitId: string }>;
}

export default function ProgressUnitPage({ params }: PageProps) {
  return (
    // What to show comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading unit…</p>}
    >
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId, unitId } = await params;
  return <ProgressUnitView learnerId={learnerId} unitId={unitId} />;
}
