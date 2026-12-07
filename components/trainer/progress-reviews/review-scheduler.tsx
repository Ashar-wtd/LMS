"use client";

import { useState, type FormEvent } from "react";
import { PlanAllReviewsDialog } from "@/components/trainer/progress-reviews/plan-all-reviews-dialog";
import { ReviewStatusKey } from "@/components/trainer/progress-reviews/review-status-key";
import { ReviewTable } from "@/components/trainer/progress-reviews/review-table";
import { TypeAndLocation } from "@/components/trainer/visits/visit-details-panels";
import { smallButtonClass } from "@/components/ui/button-styles";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { FilledField, filledControlClass } from "@/components/ui/filled-field";
import { InlineSelect } from "@/components/ui/inline-select";
import { Panel } from "@/components/ui/panel";
import { PillButton } from "@/components/ui/pill-button";
import {
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
  paginate,
} from "@/lib/pagination";
import { createScheduledReview, getPlannedDates } from "@/lib/progress-reviews";
import type {
  ProgressReview,
  ProgressReviewOptions,
  ReviewPlan,
  ReviewSchedule,
} from "@/types/progress-reviews";

interface ReviewSchedulerProps {
  initialReviews: ProgressReview[];
  options: ProgressReviewOptions;
  /** Date the "Plan All Review" boxes start on. */
  planDefaultDate: string;
  /** Address of the page where a review is carried out. */
  getReviewHref: (reviewId: string) => string;
}

/**
 * "Schedule Progress Review": a form that schedules one review, a dialog that
 * plans a run of them, and the list of the learner's reviews.
 * TODO: the list lives in the browser only, so changes are lost when the page
 * is left. Scheduling, planning and deleting are marked below where each
 * should call the API.
 */
export function ReviewScheduler({
  initialReviews,
  options,
  planDefaultDate,
  getReviewHref,
}: ReviewSchedulerProps) {
  const [reviews, setReviews] = useState(initialReviews);
  const [schedule, setSchedule] = useState<ReviewSchedule>({
    visitType: "face-to-face",
    location: "",
    startDate: "",
    reviewType: options.reviewTypes[0],
    tutorId: options.tutors[0].id,
  });
  const [dateError, setDateError] = useState<string | null>(null);
  const [isPlanning, setIsPlanning] = useState(false);
  const [reviewToDelete, setReviewToDelete] = useState<ProgressReview | null>(
    null,
  );
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [pageNumber, setPageNumber] = useState(1);

  const page = paginate(reviews, pageNumber, pageSize);

  function handleSchedule(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!schedule.startDate) {
      setDateError("Pick a start date for the review.");
      return;
    }
    // TODO: send `schedule` to the API and add the review it returns.
    setReviews((current) => [
      ...current,
      createScheduledReview(schedule.startDate, schedule.reviewType),
    ]);
    setSchedule({ ...schedule, startDate: "" });
  }

  function handlePlan(plan: ReviewPlan) {
    // TODO: send `plan` and its files to the API and add the reviews it returns.
    setReviews((current) => [
      ...current,
      ...getPlannedDates(plan).map((date) =>
        createScheduledReview(date, schedule.reviewType),
      ),
    ]);
    setIsPlanning(false);
  }

  function handleDelete(id: string) {
    // TODO: delete the review through the API.
    setReviews((current) => current.filter((review) => review.id !== id));
    setReviewToDelete(null);
  }

  return (
    <div className="space-y-5">
      <Panel
        title="Schedule"
        action={
          <button
            type="button"
            onClick={() => setIsPlanning(true)}
            className={smallButtonClass}
          >
            Plan All Review
          </button>
        }
      >
        <form onSubmit={handleSchedule} noValidate className="space-y-4">
          <TypeAndLocation
            groupName="review-visit-type"
            visitType={schedule.visitType}
            location={schedule.location}
            onChange={(changes) => setSchedule({ ...schedule, ...changes })}
          />

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <FilledField label="Start Date" required>
                <input
                  type="date"
                  value={schedule.startDate}
                  onChange={(event) => {
                    setSchedule({ ...schedule, startDate: event.target.value });
                    setDateError(null);
                  }}
                  aria-required="true"
                  aria-invalid={dateError !== null}
                  className={filledControlClass}
                />
              </FilledField>
              {dateError && (
                <p role="alert" className="mt-1.5 text-xs text-red-600">
                  {dateError}
                </p>
              )}
            </div>
            <FilledField label="Progress Review Type:">
              <select
                value={schedule.reviewType}
                onChange={(event) =>
                  setSchedule({ ...schedule, reviewType: event.target.value })
                }
                className={filledControlClass}
              >
                {options.reviewTypes.map((reviewType) => (
                  <option key={reviewType}>{reviewType}</option>
                ))}
              </select>
            </FilledField>
            <FilledField label="Tutor:">
              <select
                value={schedule.tutorId}
                onChange={(event) =>
                  setSchedule({ ...schedule, tutorId: event.target.value })
                }
                className={filledControlClass}
              >
                {options.tutors.map((tutor) => (
                  <option key={tutor.id} value={tutor.id}>
                    {tutor.name}
                  </option>
                ))}
              </select>
            </FilledField>
          </div>

          <div className="flex justify-center">
            <button type="submit" className={smallButtonClass}>
              Schedule progress review
            </button>
          </div>
        </form>
      </Panel>

      <Panel
        title="List of progress reviews"
        action={
          <InlineSelect
            label="Records per page:"
            value={String(pageSize)}
            onChange={(value) => {
              setPageSize(Number(value));
              setPageNumber(1);
            }}
            options={PAGE_SIZE_OPTIONS.map((size) => ({
              value: String(size),
              label: String(size),
            }))}
          />
        }
      >
        <div className="space-y-4">
          <ReviewStatusKey />
          <ReviewTable
            reviews={page.items}
            getReviewHref={getReviewHref}
            onDelete={setReviewToDelete}
          />

          {page.pageCount > 1 && (
            <div className="flex items-center justify-center gap-3 text-xs text-neutral-900">
              <PillButton
                disabled={page.page === 1}
                onClick={() => setPageNumber(page.page - 1)}
              >
                Previous
              </PillButton>
              <p aria-live="polite">
                {page.start} - {page.end} of {page.total}
              </p>
              <PillButton
                disabled={page.page === page.pageCount}
                onClick={() => setPageNumber(page.page + 1)}
              >
                Next
              </PillButton>
            </div>
          )}
        </div>
      </Panel>

      {isPlanning && (
        <PlanAllReviewsDialog
          defaultDate={planDefaultDate}
          options={options}
          onSave={handlePlan}
          onClose={() => setIsPlanning(false)}
        />
      )}
      <ConfirmDialog
        open={reviewToDelete !== null}
        title="Delete progress review"
        message="Delete this progress review? This cannot be undone."
        confirmLabel="Delete"
        onConfirm={() => reviewToDelete && handleDelete(reviewToDelete.id)}
        onCancel={() => setReviewToDelete(null)}
      />
    </div>
  );
}
