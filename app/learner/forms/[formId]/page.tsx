import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { OwnFormInstances } from "@/components/learner/forms/own-form-views";
import { isOwnFormId } from "@/config/forms";
import type { SearchParams } from "@/lib/search-params";

export const metadata: Metadata = {
  title: "Forms",
};

interface PageProps {
  params: Promise<{ formId: string }>;
  searchParams: Promise<SearchParams>;
}

export default function LearnerFormInstancesPage(props: PageProps) {
  return (
    // The form and filters come from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading forms…</p>}
    >
      <Content {...props} />
    </Suspense>
  );
}

async function Content({ params, searchParams }: PageProps) {
  const [{ formId }, filters] = await Promise.all([params, searchParams]);
  if (!isOwnFormId(formId)) notFound();

  return <OwnFormInstances formId={formId} searchParams={filters} />;
}
