import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ReviewForm } from "@/components/trainer/progress-reviews/review-form";
import { BackLink } from "@/components/ui/back-link";
import { getProgressReviewPath } from "@/config/learner-portfolio";
import {
  getProgressReview,
  getProgressReviewOptions,
} from "@/lib/mock/progress-reviews";

export const metadata: Metadata = {
  title: "Start Progress Review",
};

interface PageProps {
  params: Promise<{ learnerId: string; reviewId: string }>;
}

export default function ProgressReviewPage({ params }: PageProps) {
  return (
    // The learner and review come from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading review…</p>}
    >
      <Review params={params} />
    </Suspense>
  );
}

async function Review({ params }: PageProps) {
  const { learnerId, reviewId } = await params;
  const listHref = getProgressReviewPath(learnerId);
  const [review, options] = await Promise.all([
    getProgressReview(learnerId, reviewId),
    getProgressReviewOptions(),
  ]);
  if (!review) notFound();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink href={listHref} label="Back to progress reviews" />
        <h1 className="text-xl font-bold text-neutral-900">
          Start Progress Review
        </h1>
      </div>

      <ReviewForm
        review={review}
        learnerStatuses={options.learnerStatuses}
        cancelHref={listHref}
      />
    </div>
  );
}
