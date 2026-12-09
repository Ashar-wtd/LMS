import Link from "next/link";
import { formatCriterion } from "@/lib/criteria-tree";
import type { Criterion } from "@/types/templates";

interface CriteriaSummaryProps {
  criteria: Criterion[];
  /** Unit and outcome labels shown at the top right. */
  tags?: string[];
  /** Page that explains the criteria. When given, each criterion links to it. */
  href?: string;
}

/** "Assessment Criteria" list, with the unit and outcome tags beside the heading. */
export function CriteriaSummary({
  criteria,
  tags = [],
  href,
}: CriteriaSummaryProps) {
  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="text-xs font-semibold text-neutral-900">
          Assessment Criteria
        </p>
        {tags.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <li
                key={tag}
                className={
                  index === 0
                    ? "rounded bg-indigo-200 px-2 py-0.5 text-xs text-neutral-900"
                    : "rounded bg-neutral-200 px-2 py-0.5 text-xs text-neutral-900"
                }
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      {criteria.length === 0 ? (
        <p className="mt-2 text-xs text-neutral-500">No criteria set.</p>
      ) : (
        <ul className="mt-2 space-y-1.5 text-xs text-neutral-900">
          {criteria.map((criterion) => (
            <li key={criterion.id}>
              {href ? (
                <Link href={href} className="text-blue-600 hover:underline">
                  {formatCriterion(criterion)}
                </Link>
              ) : (
                formatCriterion(criterion)
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
