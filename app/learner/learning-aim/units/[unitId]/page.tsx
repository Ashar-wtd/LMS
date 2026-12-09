import type { Metadata } from "next";
import { Suspense } from "react";
import { UnitView } from "@/components/trainer/units/unit-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Unit Outcomes and Criteria",
};

interface PageProps {
  params: Promise<{ unitId: string }>;
}

export default function OwnUnitPage({ params }: PageProps) {
  return (
    // The unit comes from the URL, which is only known per request.
    <Suspense fallback={<p className="text-sm text-neutral-500">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { unitId } = await params;
  return <UnitView learnerId={OWN_PORTFOLIO_ID} unitId={unitId} />;
}
