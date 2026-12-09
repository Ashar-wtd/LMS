import type { Metadata } from "next";
import { Suspense } from "react";
import { VisitsView } from "@/components/trainer/visits/visits-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";
import type { SearchParams } from "@/lib/search-params";

export const metadata: Metadata = {
  title: "Visits",
};

interface PageProps {
  searchParams: Promise<SearchParams>;
}

export default function LearnerVisitsPage({ searchParams }: PageProps) {
  return (
    // The filters come from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading visits…</p>}
    >
      <Visits searchParams={searchParams} />
    </Suspense>
  );
}

async function Visits({ searchParams }: PageProps) {
  return (
    <VisitsView
      learnerId={OWN_PORTFOLIO_ID}
      searchParams={await searchParams}
    />
  );
}
