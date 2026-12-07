import type { Metadata } from "next";
import { Suspense } from "react";
import { ReviewList } from "@/components/trainer/progress-reviews/review-list";
import { BackLink } from "@/components/ui/back-link";
import { getLearnerPath } from "@/config/learner-portfolio";
import {
  getProgressReviewOptions,
  getProgressReviews,
} from "@/lib/mock/progress-reviews";

export const metadata: Metadata = {
  title: "Schedule Progress Review",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function ProgressReviewsPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading reviews…</p>}
    >
      <Reviews params={params} />
    </Suspense>
  );
}

async function Reviews({ params }: PageProps) {
  const { learnerId } = await params;
  const [reviews, options] = await Promise.all([
    getProgressReviews(learnerId),
    getProgressReviewOptions(),
  ]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink
          href={getLearnerPath(learnerId, "visits")}
          label="Back to visits"
        />
        <h1 className="text-xl font-bold text-neutral-900">
          Schedule Progress Review
        </h1>
      </div>

      <ReviewList
        learnerId={learnerId}
        initialReviews={reviews}
        options={options}
      />
    </div>
  );
}
