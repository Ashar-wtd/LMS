import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BackLink } from "@/components/ui/back-link";
import { getPlanTemplatePath } from "@/config/trainer-forms";
import { getUnitDetail } from "@/lib/mock/templates";
import type { LearningOutcome } from "@/types/templates";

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
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink
          href={getPlanTemplatePath(templateId)}
          label="Back to template"
        />
        <h1 className="text-xl font-bold text-neutral-900">
          [{unit.code}] {unit.title}
        </h1>
      </div>

      <div className="space-y-5 rounded-lg border border-neutral-200 bg-white p-4 text-xs text-neutral-900">
        <section>
          <h2 className="text-sm font-semibold">Learning Outcomes</h2>
          <ul className="mt-2 space-y-1.5">
            {unit.outcomes.map((outcome) => (
              <li key={outcome.id}>
                {outcome.code}:{" "}
                <a
                  href={`#${outcome.id}`}
                  className="text-blue-600 underline underline-offset-2"
                >
                  {outcome.title}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-sm font-semibold">Place in the framework</h2>
          <p className="mt-1.5 text-neutral-600">{unit.framework}</p>
        </section>

        {unit.outcomes.map((outcome) => (
          <OutcomeSection key={outcome.id} outcome={outcome} />
        ))}
      </div>
    </div>
  );
}

function OutcomeSection({ outcome }: { outcome: LearningOutcome }) {
  return (
    <section id={outcome.id} className="scroll-mt-4">
      <h2 className="text-sm font-semibold">
        [{outcome.code}] {outcome.title}
      </h2>

      <div className="mt-2 grid gap-5 md:grid-cols-2">
        <div>
          <h3 className="font-semibold">Assessment Criteria</h3>
          <dl className="mt-2 space-y-1.5">
            {outcome.criteria.map((criterion) => (
              <div key={criterion.code} className="flex gap-2">
                <dt className="w-8 shrink-0">{criterion.code}</dt>
                <dd>{criterion.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        {outcome.range && (
          <div>
            <h3 className="font-semibold">Range</h3>
            <ul className="mt-2 space-y-1.5">
              {outcome.range.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
