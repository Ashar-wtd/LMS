import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CriteriaSummary } from "@/components/trainer/templates/criteria-summary";
import { primaryButtonClass } from "@/components/ui/button-styles";
import { CheckboxGroup } from "@/components/ui/checkbox-group";
import { DetailField } from "@/components/ui/detail-field";
import { Panel } from "@/components/ui/panel";
import { LEARNING_METHODS, NO_LOCK_LABEL } from "@/config/learning-methods";
import { FORM_PATHS } from "@/config/trainer-forms";
import {
  getFrameworks,
  getLearningActivityTemplate,
  getLearningAims,
} from "@/lib/mock/templates";
import type { NamedOption } from "@/types/templates";

const EVIDENCE_OPTIONS = {
  holistic: "Holistically against multiple criteria",
  separate: "Separately against individual criteria",
};

export const metadata: Metadata = {
  title: "View Learning Activity Template",
};

interface PageProps {
  params: Promise<{ templateId: string }>;
}

/** Name of the item a template is locked to, or the "not locked" text. */
function getLockLabel(id: string | null, options: NamedOption[]): string {
  return options.find((option) => option.id === id)?.name ?? NO_LOCK_LABEL;
}

export default function ViewLearningActivityTemplatePage({
  params,
}: PageProps) {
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
  const [template, learningAims, frameworks] = await Promise.all([
    getLearningActivityTemplate(templateId),
    getLearningAims(),
    getFrameworks(),
  ]);
  if (!template) notFound();

  return (
    <Panel title="Instances" headingLevel="h1">
      <div className="space-y-5">
        <dl className="grid gap-5 md:grid-cols-3">
          <DetailField label="Template Name (for your reference only)">
            {template.centreTemplateName}
          </DetailField>
          <DetailField label="Learning Activity Name (for the Learner's reference)">
            {template.learningActivityName}
            <span className="mt-2 block">
              <CheckboxGroup
                legend="Mobile app"
                hideLegend
                options={["Available in mobile app"]}
                selected={
                  template.isAvailableInMobileApp
                    ? ["Available in mobile app"]
                    : []
                }
              />
            </span>
          </DetailField>
          <DetailField label="Primary Learning Activity Method">
            {template.method}
          </DetailField>
        </dl>

        <dl>
          <DetailField label="Task Details (Instructions for the Learner)">
            {template.taskDetails}
          </DetailField>
        </dl>

        <CheckboxGroup
          legend="Secondary Methods"
          options={LEARNING_METHODS}
          selected={template.secondaryMethods}
        />

        <div>
          <p className="text-xs font-semibold text-neutral-900">
            Optional: lock down availability to learners
          </p>
          <dl className="mt-2 grid gap-5 md:grid-cols-3">
            <DetailField label="Lock down to a single learning aim:">
              {getLockLabel(template.lockedLearningAimId, learningAims)}
            </DetailField>
            <DetailField label="Lock down to a framework (multiple standards):">
              {getLockLabel(template.lockedFrameworkId, frameworks)}
            </DetailField>
          </dl>
        </div>

        <div>
          <p className="text-xs font-semibold text-neutral-900">
            Criteria Evidence Provision
          </p>
          <div className="mt-2">
            <CheckboxGroup
              legend="How will the evidence be recorded?"
              options={Object.values(EVIDENCE_OPTIONS)}
              selected={[EVIDENCE_OPTIONS[template.evidenceProvision]]}
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-neutral-900">Criteria</p>
          <div className="mt-2 rounded-lg border border-neutral-200 p-3">
            <CriteriaSummary
              criteria={template.criteria}
              tags={template.criteriaTags}
            />
          </div>
        </div>

        <dl className="space-y-5">
          <DetailField label="Evidence (All Learners)">
            Nothing is attached
          </DetailField>
          <DetailField label="Tutor Comments & Feedback (All Learners)">
            No comments provided
          </DetailField>
        </dl>

        <div className="flex justify-center">
          <Link
            href={FORM_PATHS.learningActivityTemplates}
            className={primaryButtonClass}
          >
            Cancel
          </Link>
        </div>
      </div>
    </Panel>
  );
}
