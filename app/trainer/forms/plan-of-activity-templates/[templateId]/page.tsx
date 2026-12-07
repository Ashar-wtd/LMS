import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PlanTaskCard } from "@/components/trainer/templates/plan-task-card";
import { primaryButtonClass } from "@/components/ui/button-styles";
import { CollapsibleBlock } from "@/components/ui/collapsible-block";
import { DetailField } from "@/components/ui/detail-field";
import { Panel } from "@/components/ui/panel";
import { FORM_PATHS, getPlanTemplatePath } from "@/config/trainer-forms";
import { getPlanTemplate } from "@/lib/mock/templates";

export const metadata: Metadata = {
  title: "View Plan Of Activity/action Template",
};

interface PageProps {
  params: Promise<{ templateId: string }>;
}

export default function ViewPlanTemplatePage({ params }: PageProps) {
  return (
    // The template comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading template…</p>}
    >
      <TemplateDetails params={params} />
    </Suspense>
  );
}

async function TemplateDetails({ params }: PageProps) {
  const { templateId } = await params;
  const template = await getPlanTemplate(templateId);
  if (!template) notFound();

  return (
    <Panel title={`Template- ${template.centreName}`} headingLevel="h1">
      <div className="space-y-5">
        <dl className="flex flex-wrap gap-x-16 gap-y-4">
          <DetailField label="Template Name">{template.centreName}</DetailField>
          <DetailField label="Plan Of Activity/action">
            {template.planName}
          </DetailField>
        </dl>

        <CollapsibleBlock
          title="Tasks"
          note="Tasks listed here will be created after the learner signs the plan, but will only be visible on or after the “Start date”."
        >
          <div className="space-y-3">
            {template.tasks.map((task) => (
              <PlanTaskCard
                key={task.id}
                task={task}
                instructionsLabel="Learner Instructions"
                unitHref={getPlanTemplatePath(
                  template.id,
                  `units/${task.unit.id}`,
                )}
              />
            ))}
          </div>
        </CollapsibleBlock>

        <dl>
          <DetailField label="Attachments">Nothing Attached</DetailField>
        </dl>

        <div>
          <label
            htmlFor="additional-form"
            className="text-xs font-semibold text-neutral-900"
          >
            Additional Information
          </label>
          {/* TODO: load the forms that can be attached to a plan. */}
          <select
            id="additional-form"
            defaultValue=""
            className="mt-2 block h-8 w-52 rounded-md border border-neutral-200 bg-white px-2.5 text-xs text-neutral-900 outline-none focus:border-neutral-900"
          >
            <option value="">Please select a form</option>
            {template.additionalForms.map((form) => (
              <option key={form.id} value={form.id}>
                {form.name}
              </option>
            ))}
          </select>
        </div>

        <dl className="space-y-5">
          <DetailField label="Feedback & Comments">
            Feedback to All Learners:
          </DetailField>
          <DetailField label="Issues Arising">No comments provided</DetailField>
        </dl>

        <div className="flex justify-center">
          <Link href={FORM_PATHS.planTemplates} className={primaryButtonClass}>
            Cancel
          </Link>
        </div>
      </div>
    </Panel>
  );
}
