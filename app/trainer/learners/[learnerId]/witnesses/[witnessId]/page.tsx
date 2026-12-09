import type { Metadata } from "next";
import { Suspense } from "react";
import { SavedWitnessView } from "@/components/trainer/witnesses/witness-views";

export const metadata: Metadata = {
  title: "Expert/ Witness",
};

interface PageProps {
  params: Promise<{ learnerId: string; witnessId: string }>;
}

export default function WitnessPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading witness…</p>}
    >
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  return <SavedWitnessView {...await params} />;
}
