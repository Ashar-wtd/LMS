import type { Metadata } from "next";
import { Suspense } from "react";
import { ReviewView } from "@/components/trainer/progress-reviews/review-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Progress Review",
};

interface PageProps {
  params: Promise<{ reviewId: string }>;
}

export default function LearnerProgressReviewPage({ params }: PageProps) {
  return (
    // The review comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading review…</p>}
    >
      <Review params={params} />
    </Suspense>
  );
}

async function Review({ params }: PageProps) {
  const { reviewId } = await params;
  return <ReviewView learnerId={OWN_PORTFOLIO_ID} reviewId={reviewId} />;
}
