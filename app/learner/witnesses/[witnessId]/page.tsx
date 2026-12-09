import type { Metadata } from "next";
import { Suspense } from "react";
import { SavedWitnessView } from "@/components/trainer/witnesses/witness-views";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Expert/ Witness",
};

interface PageProps {
  params: Promise<{ witnessId: string }>;
}

export default function LearnerWitnessPage({ params }: PageProps) {
  return (
    // The witness comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading witness…</p>}
    >
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { witnessId } = await params;
  return (
    <SavedWitnessView learnerId={OWN_PORTFOLIO_ID} witnessId={witnessId} />
  );
}
