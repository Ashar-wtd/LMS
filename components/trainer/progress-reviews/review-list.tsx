"use client";

import { ReviewScheduler } from "@/components/trainer/progress-reviews/review-scheduler";
import { getProgressReviewPath } from "@/config/learner-portfolio";
import type {
  ProgressReview,
  ProgressReviewOptions,
} from "@/types/progress-reviews";

/** Date the "Plan All Review" boxes start on, as the design shows. */
const PLAN_DEFAULT_DATE = "2024-12-27";

interface ReviewListProps {
  learnerId: string;
  initialReviews: ProgressReview[];
  options: ProgressReviewOptions;
}

/** The scheduler for one learner, with the links to that learner's reviews. */
export function ReviewList({
  learnerId,
  initialReviews,
  options,
}: ReviewListProps) {
  return (
    <ReviewScheduler
      initialReviews={initialReviews}
      options={options}
      planDefaultDate={PLAN_DEFAULT_DATE}
      getReviewHref={(reviewId) => getProgressReviewPath(learnerId, reviewId)}
    />
  );
}
