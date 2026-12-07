import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AssignPlan } from "@/components/trainer/templates/assign-plan";
import {
  getAssignableLearners,
  getCohorts,
  getPlanAssignmentDetails,
  getPlanTemplate,
} from "@/lib/mock/templates";

export const metadata: Metadata = {
  title: "Assign Plan Of Activity/action",
};

interface PageProps {
  params: Promise<{ templateId: string }>;
}

export default function AssignPlanPage({ params }: PageProps) {
  return (
    // The template comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading template…</p>}
    >
      <Assign params={params} />
    </Suspense>
  );
}

async function Assign({ params }: PageProps) {
  const { templateId } = await params;
  const [template, learners, cohorts, details] = await Promise.all([
    getPlanTemplate(templateId),
    getAssignableLearners(),
    getCohorts(),
    getPlanAssignmentDetails(),
  ]);
  if (!template) notFound();

  return (
    <AssignPlan
      template={template}
      learners={learners}
      cohorts={cohorts}
      visit={details.visit}
      tasks={details.tasks}
      signature={details.signature}
    />
  );
}
