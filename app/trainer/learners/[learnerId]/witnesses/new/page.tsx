import type { Metadata } from "next";
import { Suspense } from "react";
import { WitnessForm } from "@/components/trainer/witnesses/witness-form";
import { BackLink } from "@/components/ui/back-link";
import { getWitnessPath } from "@/config/learner-portfolio";
import { getNewWitnessSignatories } from "@/lib/mock/witnesses";
import { EMPTY_WITNESS } from "@/lib/witnesses";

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
      <NewWitness params={params} />
    </Suspense>
  );
}

async function NewWitness({ params }: PageProps) {
  const { learnerId } = await params;
  const listHref = getWitnessPath(learnerId);
  const signatories = await getNewWitnessSignatories(learnerId);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink href={listHref} label="Back to witnesses" />
        <h1 className="text-xl font-bold text-neutral-900">
          Create Expert/ Witnesses
        </h1>
      </div>

      <WitnessForm
        initialDetails={EMPTY_WITNESS}
        signatories={signatories}
        listHref={listHref}
      />
    </div>
  );
}
