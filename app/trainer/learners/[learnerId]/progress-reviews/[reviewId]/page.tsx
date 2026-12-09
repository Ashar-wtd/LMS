import type { Metadata } from "next";
import { Suspense } from "react";
import { ReviewView } from "@/components/trainer/progress-reviews/review-view";

export const metadata: Metadata = {
  title: "Progress Review",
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
  return <ReviewView learnerId={learnerId} reviewId={reviewId} />;
}
