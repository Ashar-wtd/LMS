import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AssignLearningActivity } from "@/components/trainer/templates/assign-learning-activity";
import {
  getAssignableLearners,
  getCohorts,
  getCriteriaTree,
  getFrameworks,
  getLearningActivityTemplate,
  getLearningAims,
  getTutorSignature,
} from "@/lib/mock/templates";

export const metadata: Metadata = {
  title: "Assign Learning Activity",
};

interface PageProps {
  params: Promise<{ templateId: string }>;
}

export default function AssignLearningActivityPage({ params }: PageProps) {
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
  const [
    template,
    learners,
    cohorts,
    learningAims,
    frameworks,
    criteriaTree,
    signature,
  ] = await Promise.all([
    getLearningActivityTemplate(templateId),
    getAssignableLearners(),
    getCohorts(),
    getLearningAims(),
    getFrameworks(),
    getCriteriaTree(),
    getTutorSignature(),
  ]);
  if (!template) notFound();

  return (
    <AssignLearningActivity
      template={template}
      learners={learners}
      cohorts={cohorts}
      learningAims={learningAims}
      frameworks={frameworks}
      criteriaTree={criteriaTree}
      signature={signature}
    />
  );
}
