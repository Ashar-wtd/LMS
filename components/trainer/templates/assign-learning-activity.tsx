"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { CriteriaPicker } from "@/components/trainer/templates/criteria-picker";
import { GenerationReport } from "@/components/trainer/templates/generation-report";
import { LearnerPicker } from "@/components/trainer/templates/learner-picker";
import {
  primaryButtonClass,
  secondaryButtonClass,
  smallButtonClass,
} from "@/components/ui/button-styles";
import { CheckboxGroup } from "@/components/ui/checkbox-group";
import { InlineSelect } from "@/components/ui/inline-select";
import { LongTextField } from "@/components/ui/long-text-field";
import { Panel } from "@/components/ui/panel";
import { SignatureField } from "@/components/ui/signature-field";
import { LEARNING_METHODS, NO_LOCK_LABEL } from "@/config/learning-methods";
import { FORM_PATHS } from "@/config/trainer-forms";
import { filterLearners, getMethodCode } from "@/lib/assign";
import type { FormSignature } from "@/types/learner-forms";
import type {
  AssignableLearner,
  CriteriaNode,
  GeneratedActivity,
  LearningActivityTemplate,
  NamedOption,
} from "@/types/templates";

type StartedBy = "Learner" | "Tutor";

/** The screen being shown. Assigning moves from the form to the report. */
type View = "form" | "criteria" | "report";

interface AssignLearningActivityProps {
  template: LearningActivityTemplate;
  learners: AssignableLearner[];
  cohorts: NamedOption[];
  learningAims: NamedOption[];
  frameworks: NamedOption[];
  criteriaTree: CriteriaNode[];
  signature: FormSignature;
}

function toOptions(firstLabel: string, items: NamedOption[]) {
  return [
    { value: "", label: firstLabel },
    ...items.map(({ id, name }) => ({ value: id, label: name })),
  ];
}

/**
 * Assigns a learning activity template to learners.
 * TODO: nothing here is sent to a server yet. `handleSubmit` is where the
 * assignment should be saved through the API.
 */
export function AssignLearningActivity({
  template,
  learners,
  cohorts,
  learningAims,
  frameworks,
  criteriaTree,
  signature,
}: AssignLearningActivityProps) {
  const [view, setView] = useState<View>("form");

  const [cohortId, setCohortId] = useState("");
  const [isSingleLearner, setIsSingleLearner] = useState(false);
  const [hideAssigned, setHideAssigned] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [primaryMethod, setPrimaryMethod] = useState(template.method);
  // The template's own method always appears, even if the standard list lacks it.
  const primaryMethodOptions = LEARNING_METHODS.includes(template.method)
    ? LEARNING_METHODS
    : [template.method, ...LEARNING_METHODS];
  const [activityDate, setActivityDate] = useState("");
  const [secondaryMethods, setSecondaryMethods] = useState(
    template.secondaryMethods,
  );
  const [lockedAimId, setLockedAimId] = useState(
    template.lockedLearningAimId ?? "",
  );
  const [lockedFrameworkId, setLockedFrameworkId] = useState(
    template.lockedFrameworkId ?? "",
  );
  const [criteria, setCriteria] = useState<CriteriaNode[]>(
    template.criteria.map(({ id, code, text }) => ({
      id,
      label: `[${code}] ${text}`,
    })),
  );
  const [startedBy, setStartedBy] = useState<StartedBy>("Tutor");

  const visibleLearners = filterLearners(learners, cohortId, [
    (learner) => !hideAssigned || !learner.isAlreadyAssigned,
  ]);
  // Only learners still in view count as chosen.
  const chosenLearners = visibleLearners.filter(({ id }) =>
    selectedIds.includes(id),
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setView("report");
  }

  if (view === "criteria") {
    return (
      <CriteriaPicker
        tree={criteriaTree}
        initialSelectedIds={criteria.map(({ id }) => id)}
        onSave={(chosen) => {
          setCriteria(chosen);
          setView("form");
        }}
        onCancel={() => setView("form")}
      />
    );
  }

  if (view === "report") {
    const activities: GeneratedActivity[] = chosenLearners.map(
      (learner, index) => ({
        learnerId: learner.id,
        learnerName: learner.name,
        activityCode: `${getMethodCode(primaryMethod)}${index + 1}`,
        assignedBy: startedBy,
      }),
    );

    return (
      <GenerationReport
        activities={activities}
        continueHref={FORM_PATHS.learningActivityTemplates}
      />
    );
  }

  return (
    <Panel title="Select Learner" headingLevel="h1">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex flex-wrap items-end gap-x-5 gap-y-3">
          <InlineSelect
            stacked
            label="Filter learners by cohort:"
            value={cohortId}
            onChange={setCohortId}
            options={toOptions("All Cohorts", cohorts)}
          />
          <fieldset className="flex flex-wrap gap-x-5 gap-y-2 pb-1.5 text-xs text-neutral-900">
            <legend className="sr-only">How many learners to assign to</legend>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="assignMode"
                checked={!isSingleLearner}
                onChange={() => setIsSingleLearner(false)}
                className="size-4 accent-neutral-900"
              />
              Assign to multiple learners
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="assignMode"
                checked={isSingleLearner}
                onChange={() => {
                  setIsSingleLearner(true);
                  // Keep at most one learner ticked.
                  setSelectedIds((ids) => ids.slice(0, 1));
                }}
                className="size-4 accent-neutral-900"
              />
              Assign to single learner (attachments enabled)
            </label>
          </fieldset>
          <label className="flex items-center gap-2 pb-1.5 text-xs text-neutral-900">
            <input
              type="checkbox"
              checked={hideAssigned}
              onChange={(event) => setHideAssigned(event.target.checked)}
              className="size-4 accent-neutral-900"
            />
            Hide learners already assigned this template
          </label>
        </div>

        {visibleLearners.length === 0 ? (
          <NoLearners />
        ) : (
          <>
            <LearnerPicker
              learners={visibleLearners}
              selectedIds={selectedIds}
              onChange={setSelectedIds}
              single={isSingleLearner}
            />

            <div>
              <p className="text-xs font-semibold text-neutral-900">
                Task Details (Instructions for the Learner)
              </p>
              <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-neutral-500">
                {template.taskDetails}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <InlineSelect
                label="Primary Learning Activity Method:"
                value={primaryMethod}
                onChange={setPrimaryMethod}
                options={primaryMethodOptions.map((method) => ({
                  value: method,
                  label: method,
                }))}
              />
              <label className="flex items-center gap-2 text-xs text-neutral-900">
                Learning Activity Date:
                <input
                  type="date"
                  name="activityDate"
                  value={activityDate}
                  onChange={(event) => setActivityDate(event.target.value)}
                  className="h-8 rounded-md border border-neutral-200 bg-white px-2.5 text-xs outline-none focus:border-neutral-900"
                />
              </label>
            </div>

            <CheckboxGroup
              legend="Secondary Methods"
              options={LEARNING_METHODS}
              selected={secondaryMethods}
              onChange={setSecondaryMethods}
            />

            <div className="grid gap-4 md:grid-cols-2">
              <InlineSelect
                stacked
                label="Lock down to a single learning aim (Optional):"
                value={lockedAimId}
                onChange={setLockedAimId}
                options={toOptions(NO_LOCK_LABEL, learningAims)}
              />
              <InlineSelect
                stacked
                label="Lock down to a framework (multiple standards) (Optional):"
                value={lockedFrameworkId}
                onChange={setLockedFrameworkId}
                options={toOptions(NO_LOCK_LABEL, frameworks)}
              />
            </div>

            <div className="grid items-start gap-5 lg:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-neutral-900">
                  Criteria
                </p>
                <div className="mt-2 rounded-lg border border-neutral-200 p-3">
                  <button
                    type="button"
                    onClick={() => setView("criteria")}
                    className={smallButtonClass}
                  >
                    Set Criteria
                    <Plus className="size-3.5" aria-hidden="true" />
                  </button>
                  <p className="mt-3 text-xs font-semibold text-neutral-900">
                    Assessment Criteria
                  </p>
                  {criteria.length === 0 ? (
                    <p className="mt-2 text-xs text-neutral-500">
                      No criteria set.
                    </p>
                  ) : (
                    <ul className="mt-2 space-y-1.5 text-xs text-neutral-900">
                      {criteria.map((criterion) => (
                        <li key={criterion.id}>{criterion.label}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
              <LongTextField label="Evidence (All Learners)" name="evidence" />
            </div>

            <LongTextField
              label="Tutor Comments & Feedback (All Learners)"
              name="tutorComments"
              rows={7}
            />

            <div>
              <p className="text-xs font-semibold text-neutral-900">
                Declarations
              </p>
              <fieldset className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-900">
                <legend className="float-left mr-5">
                  Learning activity to be started by:
                </legend>
                {(["Learner", "Tutor"] as const).map((option) => (
                  <label key={option} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="startedBy"
                      checked={startedBy === option}
                      onChange={() => setStartedBy(option)}
                      className="size-4 accent-neutral-900"
                    />
                    {option}
                  </label>
                ))}
              </fieldset>

              <p className="mt-3 inline-flex items-center gap-2 rounded-md bg-amber-300 px-3 py-2 text-xs text-neutral-900">
                <span
                  aria-hidden="true"
                  className="size-2.5 shrink-0 rounded-full bg-red-500"
                />
                IMPORTANT: Do not sign yet if you wish to amend the learning
                activity after assignment
              </p>

              <div className="mt-3">
                <SignatureField signature={signature} />
              </div>
            </div>
          </>
        )}

        <div className="flex justify-center gap-3">
          {visibleLearners.length > 0 && (
            <button
              type="submit"
              disabled={chosenLearners.length === 0}
              className={primaryButtonClass}
            >
              Assign
            </button>
          )}
          <Link
            href={FORM_PATHS.learningActivityTemplates}
            className={
              visibleLearners.length > 0
                ? secondaryButtonClass
                : primaryButtonClass
            }
          >
            Cancel
          </Link>
        </div>
      </form>
    </Panel>
  );
}

/** Shown when no learner can be given this template. */
function NoLearners() {
  return (
    <div className="px-2 text-xs text-neutral-500">
      <p className="font-semibold text-neutral-900">Learner&apos;s Details</p>
      <p className="mt-2">There are no learners to choose from!</p>
      <p>NB. Learners are only shown when:</p>
      <ol className="mt-1 list-decimal space-y-1.5 pl-6">
        <li>
          they are registered against any of the units that match the criteria
          covered in the template
        </li>
        <li>
          the primary learning activity method is assigned to the learner&apos;s
          cohort
        </li>
      </ol>
    </div>
  );
}
