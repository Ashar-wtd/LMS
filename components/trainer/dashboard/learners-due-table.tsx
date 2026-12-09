import type { LearnerDueToComplete } from "@/types/trainer-dashboard";

interface LearnersDueTableProps {
  learners: LearnerDueToComplete[];
  /** Shown in the table when there are no rows. */
  emptyText?: string;
}

function formatDays(days: number): string {
  return `${days} ${Math.abs(days) === 1 ? "Day" : "Days"}`;
}

export function LearnersDueTable({
  learners,
  emptyText = "No learners are due in the next 90 days.",
}: LearnersDueTableProps) {
  const cellClass = "border border-neutral-200 px-3 py-2.5 text-center";

  return (
    <>
      <table className="w-full border-collapse text-xs text-neutral-700">
        <thead>
          <tr>
            <th scope="col" className={`${cellClass} font-medium`}>
              Name
            </th>
            <th scope="col" className={`${cellClass} font-medium`}>
              Days Remaining
            </th>
          </tr>
        </thead>
        <tbody>
          {learners.length === 0 && (
            <tr>
              <td colSpan={2} className={`${cellClass} text-neutral-500`}>
                {emptyText}
              </td>
            </tr>
          )}
          {learners.map((learner) => (
            <tr key={learner.id}>
              <td className={cellClass}>{learner.name}</td>
              <td className={cellClass}>{formatDays(learner.daysRemaining)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mt-4 text-center text-[11px] leading-relaxed text-neutral-500">
        Learners with a negative day count are overdue. A positive day count
        means they are on track.
      </p>
    </>
  );
}
