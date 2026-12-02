import Link from "next/link";
import { formatShortDate } from "@/lib/format";
import type { ProgressReviewRecord } from "@/types/reports";

const COLUMNS = [
  "Learner",
  "Tutor Name",
  "ULN",
  "Scheduled Progress Review Date",
  "Actual Progress Review Date",
  "Tutor Signed Date",
  "Learner Signed Date",
  "Employer Signed Date",
];

const cellClass = "whitespace-nowrap px-3 py-3 text-center";

/** A date for display, or nothing when it has not happened yet. */
function formatOptionalDate(iso: string | null): string {
  return iso ? formatShortDate(iso) : "";
}

interface ProgressReviewTableProps {
  reviews: ProgressReviewRecord[];
}

export function ProgressReviewTable({ reviews }: ProgressReviewTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 px-3 py-1">
      <table className="w-full min-w-[900px] border-collapse text-xs text-neutral-900">
        <thead>
          <tr className="border-b border-neutral-200 text-neutral-500">
            {COLUMNS.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-3 py-2.5 font-normal first:text-left [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200"
              >
                <span className="mx-auto block max-w-28">{column}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {reviews.length === 0 && (
            <tr>
              <td
                colSpan={COLUMNS.length}
                className="py-8 text-center text-neutral-500"
              >
                No records match these criteria.
              </td>
            </tr>
          )}
          {reviews.map((review) => (
            <tr
              key={review.id}
              className="border-b border-neutral-200 last:border-b-0"
            >
              <td className="whitespace-nowrap px-3 py-3">
                <Link
                  href={`/trainer/learners/${review.learnerId}`}
                  className="text-blue-600 hover:underline"
                >
                  {review.learnerName}
                </Link>
              </td>
              <td className={cellClass}>{review.tutorName}</td>
              <td className={cellClass}>{review.uln}</td>
              <td className={cellClass}>
                {formatShortDate(review.scheduledReviewDate)}
              </td>
              <td className={cellClass}>
                {review.actualReviewDate && (
                  <Link
                    href={`/trainer/learners/${review.learnerId}/progress-reviews/${review.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    {formatShortDate(review.actualReviewDate)}
                  </Link>
                )}
              </td>
              <td className={cellClass}>
                {formatOptionalDate(review.tutorSignedDate)}
              </td>
              <td className={cellClass}>
                {formatOptionalDate(review.learnerSignedDate)}
              </td>
              <td className={cellClass}>
                {formatOptionalDate(review.employerSignedDate)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
