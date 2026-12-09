import { notFound } from "next/navigation";
import { ReviewDetails } from "@/components/trainer/progress-reviews/review-details";
import { ReviewForm } from "@/components/trainer/progress-reviews/review-form";
import { BackLink } from "@/components/ui/back-link";
import {
  getPanelPath,
  getProgressReviewPath,
  isOwnPortfolio,
} from "@/config/learner-portfolio";
import {
  getProgressReview,
  getProgressReviewOptions,
} from "@/lib/mock/progress-reviews";

interface ReviewViewProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
  reviewId: string;
}

/**
 * One progress review: the read-only details once it is signed, or the form
 * a trainer fills in to start it. Shared by the trainer's and the learner's
 * portal.
 */
export async function ReviewView({ learnerId, reviewId }: ReviewViewProps) {
  const listHref = getProgressReviewPath(learnerId);
  const [review, options] = await Promise.all([
    getProgressReview(learnerId, reviewId),
    getProgressReviewOptions(),
  ]);
  // Only a trainer starts a review. A learner sees it once it is signed.
  if (!review || (!review.isSigned && isOwnPortfolio(learnerId))) notFound();

  // A signed review is opened from the pop-up on the portfolio, so that is where it goes back to.
  const backHref = review.isSigned
    ? getPanelPath(learnerId, "progressReviews")
    : listHref;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink
          href={backHref}
          label={
            review.isSigned
              ? "Back to the list of progress reviews"
              : "Back to progress reviews"
          }
        />
        <h1 className="text-xl font-bold text-neutral-900">
          {review.isSigned
            ? "Progress Review Details"
            : "Start Progress Review"}
        </h1>
      </div>

      {review.isSigned ? (
        <ReviewDetails
          learnerId={learnerId}
          review={review}
          cancelHref={backHref}
        />
      ) : (
        <ReviewForm
          review={review}
          learnerStatuses={options.learnerStatuses}
          cancelHref={listHref}
        />
      )}
    </div>
  );
}
