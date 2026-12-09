import type { Metadata } from "next";
import { Suspense } from "react";
import { NewWitnessView } from "@/components/trainer/witnesses/witness-views";

export const metadata: Metadata = {
  title: "Create Expert/ Witnesses",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function NewWitnessPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense fallback={<p className="text-sm text-neutral-500">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId } = await params;
  return <NewWitnessView learnerId={learnerId} />;
}
