import type { ReactNode } from "react";
import { smallButtonClass } from "@/components/ui/button-styles";
import { InlineSelect } from "@/components/ui/inline-select";
import { Panel } from "@/components/ui/panel";
import {
  formatDateTime,
  formatOptionalDate,
  formatShortDate,
} from "@/lib/format";
import type { ProgressReviewDetail } from "@/types/progress-reviews";

interface ReviewOverviewProps {
  review: ProgressReviewDetail;
  actualDate: string;
  learnerStatus: string;
  learnerStatuses: string[];
  onSetToday: () => void;
  onLearnerStatusChange: (status: string) => void;
}

/** "Overview" panel at the top of a progress review. */
export function ReviewOverview({
  review,
  actualDate,
  learnerStatus,
  learnerStatuses,
  onSetToday,
  onLearnerStatusChange,
}: ReviewOverviewProps) {
  return (
    <Panel title="Overview">
      <dl className="flex flex-wrap gap-x-8 gap-y-4">
        <Fact label="Actual Date">
          <span aria-live="polite">{formatShortDate(actualDate)}</span>
          <div className="mt-1.5">
            <button
              type="button"
              onClick={onSetToday}
              className={smallButtonClass}
            >
              Set today
            </button>
          </div>
        </Fact>
        <Fact label="Scheduled Progress Review Date">
          {formatDateTime(review.scheduledAt)}
        </Fact>
        <Fact label="Last Progress Review Date">
          {formatOptionalDate(review.lastReviewDate) || "None"}
        </Fact>
        <Fact label="Progress Review Type">{review.reviewType}</Fact>
        <Fact label="LSF">{review.lsf ?? "Not specified"}</Fact>
        <div>
          <InlineSelect
            stacked
            label="Learner Status:"
            value={learnerStatus}
            onChange={onLearnerStatusChange}
            options={learnerStatuses.map((status) => ({
              value: status,
              label: status,
            }))}
          />
        </div>
      </dl>
    </Panel>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-semibold text-neutral-900">{label}</dt>
      <dd className="mt-2 text-xs text-neutral-500">{children}</dd>
    </div>
  );
}
