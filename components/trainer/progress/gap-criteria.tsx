import { GAP_PROGRESS_STYLES } from "@/config/progress";
import { cn } from "@/lib/cn";
import type { GapCriterion, GapProgress } from "@/types/progress";

/** The key: what each coloured letter means. */
export function ProgressKey() {
  return (
    <ul className="grid gap-x-6 gap-y-2 rounded-lg border border-neutral-200 p-3 text-xs text-neutral-900 md:grid-flow-col md:grid-rows-2">
      {(Object.keys(GAP_PROGRESS_STYLES) as GapProgress[]).map((progress) => (
        <li key={progress} className="flex items-center gap-2.5">
          <ProgressBadge progress={progress} isDecorative />
          {GAP_PROGRESS_STYLES[progress].label}
        </li>
      ))}
    </ul>
  );
}

const headerClass =
  "px-3 py-2 font-normal [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200";

/** Criteria with the evidence that covers each one and its progress badge. */
export function CriteriaTable({ criteria }: { criteria: GapCriterion[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[34rem] border-collapse text-center text-xs text-neutral-900">
        <thead>
          <tr className="border-b border-neutral-200 text-neutral-500">
            <th scope="col" className={`${headerClass} text-left`}>
              Criteria
            </th>
            <th scope="col" className={`${headerClass} w-52`}>
              Supporting Evidence
            </th>
            <th scope="col" className={`${headerClass} w-24`}>
              Progress
            </th>
          </tr>
        </thead>
        <tbody>
          {criteria.map((criterion) => (
            <tr key={criterion.id} className="border-b border-neutral-200">
              <th
                scope="row"
                className="max-w-md px-3 py-3 text-left font-normal"
              >
                {criterion.label}
              </th>
              <td className="px-3 py-3">
                <ul className="flex flex-wrap justify-center gap-1.5">
                  {criterion.evidenceCodes.map((code) => (
                    <li
                      key={code}
                      className="rounded-md bg-neutral-900 px-1.5 py-0.5 text-[10px] font-medium text-white"
                    >
                      {code}
                    </li>
                  ))}
                </ul>
              </td>
              <td className="px-3 py-3">
                <ProgressBadge progress={criterion.progress} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface ProgressBadgeProps {
  progress: GapProgress;
  /** In the key the meaning is written beside the badge, so it needs no label of its own. */
  isDecorative?: boolean;
}

/** Coloured square with the letter of a gap analysis state. */
function ProgressBadge({ progress, isDecorative = false }: ProgressBadgeProps) {
  const { letter, label, className } = GAP_PROGRESS_STYLES[progress];

  return (
    <span
      aria-hidden={isDecorative || undefined}
      title={isDecorative ? undefined : label}
      className={cn(
        "inline-flex size-5 shrink-0 items-center justify-center rounded text-[11px] font-medium",
        className,
      )}
    >
      {letter}
      {!isDecorative && <span className="sr-only">: {label}</span>}
    </span>
  );
}
