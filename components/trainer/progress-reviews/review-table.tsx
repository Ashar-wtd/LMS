import { StatusSquare } from "@/components/trainer/progress-reviews/review-status-key";
import { PillButton, PillLink } from "@/components/ui/pill-button";
import { formatOptionalDate, formatShortDate } from "@/lib/format";
import {
  formatDifferenceDays,
  REVIEW_STATUS_STYLES,
} from "@/lib/progress-reviews";
import type { ProgressReview } from "@/types/progress-reviews";

const HEADERS = [
  "Progress Review Type",
  "Scheduled Progress Review Date",
  "Actual Progress Review Date",
  "Difference Days (Scheduled/ Actual)",
  "Status",
  "Overall progress",
  "Unit progress",
  "Action",
];

interface ReviewTableProps {
  reviews: ProgressReview[];
  /** Address of the page where a review is carried out. */
  getReviewHref: (reviewId: string) => string;
  onDelete: (review: ProgressReview) => void;
}

/** "List of progress reviews": one row per review, with Start or Open, and Delete. */
export function ReviewTable({
  reviews,
  getReviewHref,
  onDelete,
}: ReviewTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[52rem] border-collapse text-center text-xs text-neutral-900">
        <thead>
          <tr className="border-b border-neutral-200 text-neutral-500">
            {HEADERS.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-2 py-2.5 font-normal [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200"
              >
                <span className="mx-auto block max-w-28">{header}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {reviews.length === 0 && (
            <tr>
              <td colSpan={HEADERS.length} className="py-8 text-neutral-500">
                No progress reviews have been scheduled yet.
              </td>
            </tr>
          )}
          {reviews.map((review) => {
            const isStarted = review.status !== "scheduled";
            const name = `${review.reviewType} of ${formatShortDate(review.scheduledDate)}`;

            return (
              <tr key={review.id} className="border-b border-neutral-200">
                <td className="px-2 py-3">{review.reviewType}</td>
                <td className="px-2 py-3">
                  {formatShortDate(review.scheduledDate)}
                </td>
                <td className="px-2 py-3">
                  {formatOptionalDate(review.actualDate)}
                </td>
                <td className="px-2 py-3 text-red-600">
                  {formatDifferenceDays(review)}
                </td>
                <td className="px-2 py-3">
                  <span className="inline-flex items-center gap-1.5">
                    {REVIEW_STATUS_STYLES[review.status].label}
                    <StatusSquare status={review.status} size="sm" />
                  </span>
                </td>
                <td className="px-2 py-3">{review.overallProgressPercent}%</td>
                {/* TODO: link this to the unit progress page once it is designed. */}
                <td className="px-2 py-3 underline underline-offset-2">
                  {review.unitProgressPercent}%
                </td>
                <td className="px-2 py-3">
                  <span className="inline-flex gap-1.5">
                    <PillLink
                      href={getReviewHref(review.id)}
                      aria-label={`${isStarted ? "Open" : "Start"} ${name}`}
                    >
                      {isStarted ? "Open" : "Start"}
                    </PillLink>
                    {/* A review that has been started can no longer be deleted here. */}
                    <PillButton
                      disabled={isStarted}
                      onClick={() => onDelete(review)}
                      aria-label={`Delete ${name}`}
                    >
                      Delete
                    </PillButton>
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
