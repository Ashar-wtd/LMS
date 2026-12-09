import type { Metadata } from "next";
import { Suspense } from "react";
import { SupportedFileTypesView } from "@/components/trainer/evidence/supported-file-types-view";

export const metadata: Metadata = {
  title: "Supported file format",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function SupportedFileTypesPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense fallback={<p className="text-sm text-neutral-500">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId } = await params;
  return <SupportedFileTypesView learnerId={learnerId} />;
}
