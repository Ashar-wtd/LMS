"use client";

import Link from "next/link";
import { PopUpTable } from "@/components/trainer/portfolio/pop-up-table";
import { Modal } from "@/components/ui/modal";
import {
  getProgressReviewPath,
  type PortfolioPanel,
} from "@/config/learner-portfolio";
import { usePortfolioPanel } from "@/hooks/use-portfolio-panel";
import { formatOptionalDate, formatShortDate } from "@/lib/format";
import type { ReviewRecord } from "@/types/progress-reviews";

const HEADERS = [
  "Units Covered",
  "Date",
  "Progress Review Type",
  "Progress Review By",
  "Learner Signed",
];

interface ReviewRecordsDialogProps {
  learnerId: string;
  /** Which pop-up this is: the signed reviews or the cancelled ones. */
  panel: Extract<PortfolioPanel, "progressReviews" | "cancellations">;
  /** Title of the pop-up, without the count. */
  title: string;
  /** Shown instead of rows when there are none. */
  emptyText: string;
  records: ReviewRecord[];
}

/**
 * "Progress Reviews" and "Cancellations" pop-ups on the portfolio. Both list
 * progress reviews in the same columns, and the date opens the review.
 */
export function ReviewRecordsDialog({
  learnerId,
  panel: panelName,
  title,
  emptyText,
  records,
}: ReviewRecordsDialogProps) {
  const panel = usePortfolioPanel(panelName);
  if (!panel.isOpen) return null;

  return (
    <Modal
      open
      size="lg"
      title={`${title} (${records.length})`}
      onClose={panel.close}
    >
      <PopUpTable
        headers={HEADERS}
        emptyText={emptyText}
        rows={records.map((record) => ({
          key: record.id,
          cells: [
            record.unitsCovered.length === 0 ? (
              "None"
            ) : (
              <span key="units" className="flex flex-wrap gap-x-1.5 gap-y-0.5">
                {record.unitsCovered.map((unit, index) => (
                  // The same label can appear more than once, so the position is the key.
                  <span key={index} className="whitespace-nowrap">
                    {unit}
                  </span>
                ))}
              </span>
            ),
            <Link
              key="date"
              href={getProgressReviewPath(learnerId, record.id)}
              aria-label={`Open the progress review of ${formatShortDate(record.date)}`}
              className="text-blue-600 hover:underline"
            >
              {formatShortDate(record.date)}
            </Link>,
            record.reviewType,
            record.reviewedBy,
            formatOptionalDate(record.learnerSignedDate) || "Not signed",
          ],
        }))}
      />
    </Modal>
  );
}
