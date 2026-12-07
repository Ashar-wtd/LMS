"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { LearnerPicker } from "@/components/trainer/templates/learner-picker";
import {
  PlanTaskCard,
  TaskField,
} from "@/components/trainer/templates/plan-task-card";
import {
  primaryButtonClass,
  secondaryButtonClass,
} from "@/components/ui/button-styles";
import { CheckboxGroup } from "@/components/ui/checkbox-group";
import { CollapsibleBlock } from "@/components/ui/collapsible-block";
import { DetailField } from "@/components/ui/detail-field";
import { InlineSelect } from "@/components/ui/inline-select";
import { LongTextField } from "@/components/ui/long-text-field";
import { Panel } from "@/components/ui/panel";
import { PillButton } from "@/components/ui/pill-button";
import { SignatureField } from "@/components/ui/signature-field";
import { FORM_PATHS, getPlanTemplatePath } from "@/config/trainer-forms";
import { filterLearners } from "@/lib/assign";
import { formatShortDate } from "@/lib/format";
import type { FormSignature } from "@/types/learner-forms";
import type {
  AssignableLearner,
  NamedOption,
  PlanTask,
  PlanTemplate,
  PlanVisit,
} from "@/types/templates";

const FACE_TO_FACE = "Face-to-face visit";

/** The three tick boxes that narrow the list of learners. */
const LEARNER_FILTERS = {
  studiesUnit:
    "Show learners studying at least one unit set in this Plan Of Activity/action (remove tick to show all learners)",
  withoutActivities:
    "Only show learners who have not been set any of the Written Questions or Learning Activity Templates set in this Plan Of Activity/action",
  hideAssigned:
    "Hide learners already assigned to this Plan Of Activity/action.",
};

type LearnerFilter = keyof typeof LEARNER_FILTERS;

interface AssignPlanProps {
  template: PlanTemplate;
  learners: AssignableLearner[];
  cohorts: NamedOption[];
  visit: PlanVisit;
  /** The scheduled tasks that will be created for the learners. */
  tasks: PlanTask[];
  signature: FormSignature;
}

/**
 * Assigns a Plan Of Activity/action template to learners.
 * TODO: nothing here is sent to a server yet. `handleSubmit` is where the
 * assignment should be saved through the API.
 */
export function AssignPlan({
  template,
  learners,
  cohorts,
  visit,
  tasks: initialTasks,
  signature,
}: AssignPlanProps) {
  const [cohortId, setCohortId] = useState("");
  const [filters, setFilters] = useState<Record<LearnerFilter, boolean>>({
    studiesUnit: true,
    withoutActivities: false,
    hideAssigned: false,
  });
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [tasks, setTasks] = useState(initialTasks);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [isSigned, setIsSigned] = useState(false);
  const [message, setMessage] = useState("");

  const visibleLearners = filterLearners(learners, cohortId, [
    (learner) => !filters.studiesUnit || learner.studiesTemplateUnit,
    (learner) => !filters.withoutActivities || !learner.hasTemplateActivities,
    (learner) => !filters.hideAssigned || !learner.isAlreadyAssigned,
  ]);
  // Only learners still in view count as chosen.
  const chosenCount = visibleLearners.filter(({ id }) =>
    selectedIds.includes(id),
  ).length;
  const signedNote = isSigned && (
    <p className="text-xs text-green-600">
      This plan of activity/action has already been signed.
    </p>
  );

  function updateTask(id: string, changes: Partial<PlanTask>) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, ...changes } : task)),
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "The plan was not assigned. Assigning is not connected to a server yet.",
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Panel
        title="Assign Plan Of Activity/action to Learner (s)"
        headingLevel="h1"
      >
        <div className="space-y-4">
          <InlineSelect
            label="Cohort"
            hideLabel
            value={cohortId}
            onChange={setCohortId}
            options={[
              { value: "", label: "All Cohorts" },
              ...cohorts.map(({ id, name }) => ({ value: id, label: name })),
            ]}
          />

          <fieldset className="space-y-2.5">
            <legend className="sr-only">Which learners to show</legend>
            {(Object.keys(LEARNER_FILTERS) as LearnerFilter[]).map((key) => (
              <label
                key={key}
                className="flex items-start gap-2 text-xs text-neutral-900"
              >
                <input
                  type="checkbox"
                  checked={filters[key]}
                  onChange={(event) =>
                    setFilters({ ...filters, [key]: event.target.checked })
                  }
                  className="size-4 shrink-0 accent-neutral-900"
                />
                {LEARNER_FILTERS[key]}
              </label>
            ))}
          </fieldset>

          {visibleLearners.length === 0 ? (
            <p className="px-3 text-xs text-neutral-500">
              No learners match this criteria
            </p>
          ) : (
            <LearnerPicker
              learners={visibleLearners}
              selectedIds={selectedIds}
              onChange={setSelectedIds}
            />
          )}
        </div>
      </Panel>

      {chosenCount > 0 && (
        <>
          <Panel title="Schedules and Appointments" action={signedNote}>
            <div className="grid gap-6 md:grid-cols-2">
              <VisitColumn title="This Plan Of Activity/action Visit">
                <DetailField label="Title">{visit.title}</DetailField>
                <DetailField label="Date">
                  {formatShortDate(visit.date)}
                </DetailField>
                <DetailField label="Type">
                  <VisitTypeBox isFaceToFace={visit.isFaceToFace} />
                </DetailField>
                <DetailField label="Learner Status">
                  {visit.learnerStatus}
                </DetailField>
                <DetailField label="Outcome">
                  {visit.outcome ?? "Not Set"}
                </DetailField>
              </VisitColumn>

              <VisitColumn title="Set Next Planned Visit">
                <DetailField label="Visit Type">
                  {visit.next.visitType}
                </DetailField>
                <DetailField label="Type">
                  <VisitTypeBox isFaceToFace={visit.next.isFaceToFace} />
                </DetailField>
                <DetailField label="Location">
                  {visit.next.location}
                </DetailField>
                <div className="grid grid-cols-2 gap-4">
                  <DetailField label="Start Date">
                    {formatShortDate(visit.next.startDate)}
                  </DetailField>
                  <DetailField label="End Date">
                    {formatShortDate(visit.next.endDate)}
                  </DetailField>
                  <DetailField label="Start Time:">
                    {visit.next.startTime}
                  </DetailField>
                  <DetailField label="End Time">
                    {visit.next.endTime}
                  </DetailField>
                </div>
              </VisitColumn>
            </div>
          </Panel>

          <Panel title="Plan Of Activity/Action" action={signedNote}>
            <div className="space-y-5">
              <CollapsibleBlock title="Tasks">
                <div className="space-y-3">
                  {tasks.map((task) => {
                    const isEditing = task.id === editingTaskId;

                    return (
                      <PlanTaskCard
                        key={task.id}
                        task={task}
                        instructionsLabel="Details of Planned Learning Activity"
                        unitHref={getPlanTemplatePath(
                          template.id,
                          `units/${task.unit.id}`,
                        )}
                        extraFields={
                          <>
                            <TaskDate
                              label="Start Date"
                              value={task.startDate}
                              isEditing={isEditing}
                              onChange={(startDate) =>
                                updateTask(task.id, { startDate })
                              }
                            />
                            <TaskDate
                              label="Due Date"
                              value={task.dueDate}
                              isEditing={isEditing}
                              onChange={(dueDate) =>
                                updateTask(task.id, { dueDate })
                              }
                            />
                          </>
                        }
                        action={
                          <PillButton
                            className="rounded-md py-1"
                            onClick={() =>
                              setEditingTaskId(isEditing ? null : task.id)
                            }
                          >
                            {isEditing ? "Done" : "Edit date"}
                          </PillButton>
                        }
                      />
                    );
                  })}
                </div>
              </CollapsibleBlock>

              <dl>
                <DetailField label="Attachments">Nothing Attached</DetailField>
              </dl>

              <LongTextField
                label="Feedback & Comments (All learners)"
                name="feedback"
                rows={7}
              />
              <LongTextField label="Issues Arising" name="issues" rows={7} />

              <div>
                <p className="text-xs font-semibold text-neutral-900">
                  Signatures
                </p>
                <div className="mt-2">
                  <SignatureField
                    signature={signature}
                    checked={isSigned}
                    onChange={setIsSigned}
                  />
                </div>
              </div>
            </div>
          </Panel>
        </>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3">
        {chosenCount > 0 && (
          <button type="submit" className={primaryButtonClass}>
            Assign
          </button>
        )}
        <Link
          href={FORM_PATHS.planTemplates}
          className={
            chosenCount > 0 ? secondaryButtonClass : primaryButtonClass
          }
        >
          Cancel
        </Link>
      </div>
      <p role="status" className="text-center text-xs text-red-600">
        {message}
      </p>
    </form>
  );
}

function VisitColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-sm font-medium text-neutral-900">{title}</h2>
      <dl className="mt-3 space-y-4">{children}</dl>
    </section>
  );
}

/** Read-only "Face-to-face visit" tick box. */
function VisitTypeBox({ isFaceToFace }: { isFaceToFace: boolean }) {
  return (
    <CheckboxGroup
      legend="Visit type"
      hideLegend
      options={[FACE_TO_FACE]}
      selected={isFaceToFace ? [FACE_TO_FACE] : []}
    />
  );
}

interface TaskDateProps {
  label: string;
  value: string | null;
  isEditing: boolean;
  onChange: (value: string | null) => void;
}

/** A task date: plain text normally, a date box while "Edit date" is on. */
function TaskDate({ label, value, isEditing, onChange }: TaskDateProps) {
  return (
    <TaskField label={label}>
      {isEditing ? (
        <input
          type="date"
          aria-label={label}
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value || null)}
          className="h-7 rounded border border-neutral-300 bg-white px-2 text-xs text-neutral-900 outline-none focus:border-neutral-900"
        />
      ) : value ? (
        formatShortDate(value)
      ) : (
        "Not set"
      )}
    </TaskField>
  );
}
