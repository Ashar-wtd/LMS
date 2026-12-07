import { formatShortDate } from "@/lib/format";
import type { ProgressReviewDetail } from "@/types/progress-reviews";

const headerClass =
  "px-3 py-2.5 font-normal [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200";

/** A change in percent, or "--" when there is nothing to compare with. */
function formatChange(percent: number | null): string {
  if (percent === null) return "--";
  return percent > 0 ? `+${percent}%` : `${percent}%`;
}

interface ReviewTableProps {
  review: ProgressReviewDetail;
}

/** "Unit Progression between progress reviews": one row per unit, then the overall line. */
export function UnitProgressionTable({ review }: ReviewTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[30rem] border-collapse text-center text-xs text-neutral-900">
        <thead>
          <tr className="border-b border-neutral-200 text-neutral-500">
            {/* TODO: the design says "click to read". Link each unit once its page is designed. */}
            <th scope="col" className={`${headerClass} text-left`}>
              Unit
            </th>
            <th scope="col" className={headerClass}>
              Progress
            </th>
            <th scope="col" className={headerClass}>
              Planned end date
            </th>
            <th scope="col" className={headerClass}>
              Change since Last Progress Review(%)
            </th>
          </tr>
        </thead>
        <tbody>
          {review.units.map((unit) => (
            <tr key={unit.id} className="border-b border-neutral-200">
              <th scope="row" className="px-3 py-3.5 text-left font-normal">
                {unit.name}
              </th>
              <td className="px-3 py-3.5">{unit.progressPercent}%</td>
              <td className="px-3 py-3.5">
                {formatShortDate(unit.plannedEndDate)}
              </td>
              <td className="px-3 py-3.5">
                {formatChange(unit.changePercent)}
              </td>
            </tr>
          ))}
          <tr className="bg-neutral-100">
            <th scope="row" className="px-3 py-3 text-left font-normal">
              Overall
            </th>
            <td className="px-3 py-3">{review.overallProgressPercent}%</td>
            <td />
            <td className="px-3 py-3">
              {formatChange(review.overallChangePercent)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/** "Achievements between progress reviews": what was finished since the last review. */
export function AchievementsTable({ review }: ReviewTableProps) {
  const columns = [
    {
      header: "Learning Activities Completed",
      names: review.completedActivities,
      emptyText: "No learning activities were completed",
    },
    {
      header: "Units Signed Off",
      names: review.signedOffUnits,
      emptyText: "No units signed off",
    },
  ];

  return (
    <table className="w-full table-fixed border-collapse text-center text-xs text-neutral-900">
      <thead>
        <tr className="border-y border-neutral-200 text-neutral-500">
          {columns.map(({ header }) => (
            <th key={header} scope="col" className={headerClass}>
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr className="border-b border-neutral-200 align-top">
          {columns.map(({ header, names, emptyText }) => (
            <td key={header} className="px-3 py-3">
              {names.length === 0 ? (
                emptyText
              ) : (
                <ul className="space-y-1">
                  {names.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              )}
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  );
}
