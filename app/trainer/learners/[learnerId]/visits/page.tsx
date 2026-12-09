import type { Metadata } from "next";
import { Suspense } from "react";
import { VisitsView } from "@/components/trainer/visits/visits-view";
import type { SearchParams } from "@/lib/search-params";

export const metadata: Metadata = {
  title: "Visits",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
  searchParams: Promise<SearchParams>;
}

export default function VisitsPage(props: PageProps) {
  return (
    // The learner and filters come from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading visits…</p>}
    >
      <Visits {...props} />
    </Suspense>
  );
}

async function Visits({ params, searchParams }: PageProps) {
  const [{ learnerId }, filters] = await Promise.all([params, searchParams]);
  return <VisitsView learnerId={learnerId} searchParams={filters} />;
}
