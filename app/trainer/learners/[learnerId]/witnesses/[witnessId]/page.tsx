import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { WitnessForm } from "@/components/trainer/witnesses/witness-form";
import { BackLink } from "@/components/ui/back-link";
import { getWitnessPath } from "@/config/learner-portfolio";
import { getWitness } from "@/lib/mock/witnesses";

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
      <SavedWitness params={params} />
    </Suspense>
  );
}

async function SavedWitness({ params }: PageProps) {
  const { learnerId, witnessId } = await params;
  const listHref = getWitnessPath(learnerId);
  const witness = await getWitness(learnerId, witnessId);
  if (!witness) notFound();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink href={listHref} label="Back to witnesses" />
        <h1 className="text-xl font-bold text-neutral-900">Expert/ Witness</h1>
      </div>

      <WitnessForm
        initialDetails={witness.details}
        signatories={witness.signatories}
        savedDocuments={witness.documents}
        readOnly
        listHref={listHref}
      />
    </div>
  );
}
