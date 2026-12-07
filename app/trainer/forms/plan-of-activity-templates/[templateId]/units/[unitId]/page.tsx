import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { UnitDetailView } from "@/components/trainer/units/unit-detail-view";
import { getPlanTemplatePath } from "@/config/trainer-forms";
import { getUnitDetail } from "@/lib/mock/templates";

export const metadata: Metadata = {
  title: "Unit Outcomes and Criteria",
};

interface PageProps {
  params: Promise<{ templateId: string; unitId: string }>;
}

export default function UnitDetailPage({ params }: PageProps) {
  return (
    // The unit comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading unit…</p>}
    >
      <Unit params={params} />
    </Suspense>
  );
}

async function Unit({ params }: PageProps) {
  const { templateId, unitId } = await params;
  const unit = await getUnitDetail(unitId);
  if (!unit) notFound();

  return (
    <UnitDetailView
      unit={unit}
      backHref={getPlanTemplatePath(templateId)}
      backLabel="Back to template"
    />
  );
}
