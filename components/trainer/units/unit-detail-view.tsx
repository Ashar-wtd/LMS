import { BackLink } from "@/components/ui/back-link";
import type { LearningOutcome, UnitDetail } from "@/types/templates";

interface UnitDetailViewProps {
  unit: UnitDetail;
  /** Where the back arrow goes, and what it is called for screen readers. */
  backHref: string;
  backLabel: string;
}

/** A unit's page: its learning outcomes, where it sits, and the criteria of each outcome. */
export function UnitDetailView({
  unit,
  backHref,
  backLabel,
}: UnitDetailViewProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink href={backHref} label={backLabel} />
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
                {outcome.ref ?? outcome.code}:{" "}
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
