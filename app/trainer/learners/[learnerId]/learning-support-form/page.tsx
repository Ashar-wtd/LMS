import type { Metadata } from "next";
import { Suspense } from "react";
import { LearningSupportForm } from "@/components/trainer/learning-support/learning-support-form";
import { BackLink } from "@/components/ui/back-link";
import { getLearnerPath } from "@/config/learner-portfolio";
import { getLearningSupportForm } from "@/lib/mock/learning-support";

export const metadata: Metadata = {
  title: "Learning Support Form",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function LearningSupportFormPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading form…</p>}
    >
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: PageProps) {
  const { learnerId } = await params;
  const formsHref = getLearnerPath(learnerId, "forms");
  const data = await getLearningSupportForm(learnerId);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink href={formsHref} label="Back to learner portfolio" />
        <h1 className="text-xl font-bold text-neutral-900">
          5.Learning Support Form
        </h1>
      </div>

      <LearningSupportForm data={data} cancelHref={formsHref} />
    </div>
  );
}
