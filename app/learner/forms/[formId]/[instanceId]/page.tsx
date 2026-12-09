import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { OwnFormInstance } from "@/components/learner/forms/own-form-views";
import { isOwnFormId } from "@/config/forms";

export const metadata: Metadata = {
  title: "Form",
};

interface PageProps {
  params: Promise<{ formId: string; instanceId: string }>;
}

export default function LearnerFormInstancePage({ params }: PageProps) {
  return (
    // The form comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading form…</p>}
    >
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { formId, instanceId } = await params;
  if (!isOwnFormId(formId)) notFound();

  return <OwnFormInstance formId={formId} instanceId={instanceId} />;
}
