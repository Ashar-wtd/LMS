"use client";

import { useState, type FormEvent } from "react";
import { OutcomePicker } from "@/components/trainer/visits/outcome-picker";
import {
  smallButtonClass,
  smallDangerButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { FileDropzone } from "@/components/ui/file-dropzone";
import { FileList } from "@/components/ui/file-list";
import { FilledField, filledControlClass } from "@/components/ui/filled-field";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/cn";
import {
  ACTIVITY_TYPE_LABELS,
  getTaskError,
  TASK_KIND_LABELS,
} from "@/lib/plan-tasks";
import type { CriteriaNode } from "@/types/templates";
import type {
  ActivityType,
  PlanFormOptions,
  PlanTaskDraft,
  PlanTaskKind,
} from "@/types/visits";

interface TaskDialogProps {
  /** The task to start from. Its `id` is "" for a task that is being added. */
  task: PlanTaskDraft;
  options: PlanFormOptions;
  criteriaTree: CriteriaNode[];
  completedCriteriaIds: string[];
  onSave: (task: PlanTaskDraft) => void;
  /** Removes the task from the plan. Only offered for a task that was saved before. */
  onDelete: () => void;
  onClose: () => void;
}

/**
 * "Add task" dialog, with its "Activity" and "Learning Activity" tabs.
 * "Select Outcome" swaps the dialog's content for the outcome picker and back,
 * so nothing typed into the task is lost.
 * Render it only while it should be open, so each opening starts fresh.
 */
export function TaskDialog({
  task,
  options,
  criteriaTree,
  completedCriteriaIds,
  onSave,
  onDelete,
  onClose,
}: TaskDialogProps) {
  const isNew = task.id === "";
  const [draft, setDraft] = useState(task);
  const [isPickingOutcome, setIsPickingOutcome] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isLearningActivity = draft.kind === "learning-activity";

  function update(changes: Partial<PlanTaskDraft>) {
    setDraft((current) => ({ ...current, ...changes }));
    setError(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Stop the event here so it never reaches a form further up the page.
    event.stopPropagation();

    const problem = getTaskError(draft);
    if (problem) {
      setError(problem);
      return;
    }
    onSave(draft);
  }

  if (isPickingOutcome) {
    return (
      <Modal
        open
        size="lg"
        title="Select Outcome"
        onClose={() => setIsPickingOutcome(false)}
      >
        <OutcomePicker
          tree={criteriaTree}
          completedCriteriaIds={completedCriteriaIds}
          initialSelectedIds={draft.outcomeIds}
          initialEvidence={draft.outcomeEvidence}
          onCancel={() => setIsPickingOutcome(false)}
          onContinue={(outcomeIds, outcomeEvidence) => {
            update({ outcomeIds, outcomeEvidence });
            setIsPickingOutcome(false);
          }}
        />
      </Modal>
    );
  }

  return (
    <Modal
      open
      size="lg"
      title={isNew ? "Add task" : "Edit task"}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div role="tablist" aria-label="Type of task" className="flex gap-4">
          {(Object.keys(TASK_KIND_LABELS) as PlanTaskKind[]).map((kind) => (
            <button
              key={kind}
              type="button"
              role="tab"
              aria-selected={draft.kind === kind}
              onClick={() => update({ kind })}
              className={cn(
                "border-b-2 pb-0.5 text-xs",
                draft.kind === kind
                  ? "border-neutral-900 font-semibold text-neutral-900"
                  : "border-transparent text-neutral-500 hover:text-neutral-900",
              )}
            >
              {TASK_KIND_LABELS[kind]}
            </button>
          ))}
        </div>

        {isLearningActivity && (
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPickingOutcome(true)}
              className={smallButtonClass}
            >
              Select Outcome
            </button>
            <p className="text-xs text-neutral-900">
              {draft.outcomeIds.length > 0 ? (
                `${draft.outcomeIds.length} selected`
              ) : (
                <>
                  Required<span className="text-red-600">*</span>
                </>
              )}
            </p>
          </div>
        )}

        <div
          className={cn(
            "grid gap-3 sm:grid-cols-2",
            isLearningActivity ? "lg:grid-cols-5" : "lg:grid-cols-4",
          )}
        >
          {isLearningActivity && (
            <FilledField label="Learning Activity Method">
              <select
                value={draft.method}
                onChange={(event) => update({ method: event.target.value })}
                className={filledControlClass}
              >
                {options.methods.map((method) => (
                  <option key={method}>{method}</option>
                ))}
              </select>
            </FilledField>
          )}
          <FilledField label="Start by">
            <select
              value={draft.startBy}
              onChange={(event) => update({ startBy: event.target.value })}
              className={filledControlClass}
            >
              {options.startByOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </FilledField>
          <FilledField label="Start Date">
            <input
              type="date"
              value={draft.startDate}
              onChange={(event) => update({ startDate: event.target.value })}
              className={filledControlClass}
            />
          </FilledField>
          <FilledField label="Due Date">
            <input
              type="date"
              value={draft.dueDate}
              onChange={(event) => update({ dueDate: event.target.value })}
              className={filledControlClass}
            />
          </FilledField>

          <fieldset className="rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2.5">
            <legend className="sr-only">Activity type</legend>
            <p aria-hidden="true" className="text-xs text-neutral-800">
              Activity type
            </p>
            <div className="mt-1.5 space-y-1">
              {(Object.keys(ACTIVITY_TYPE_LABELS) as ActivityType[]).map(
                (activityType) => (
                  <label
                    key={activityType}
                    className="flex items-center gap-1.5 text-xs text-neutral-900"
                  >
                    <input
                      type="radio"
                      name="activity-type"
                      checked={draft.activityType === activityType}
                      onChange={() => update({ activityType })}
                      className="size-3.5 accent-neutral-900"
                    />
                    {ACTIVITY_TYPE_LABELS[activityType]}
                  </label>
                ),
              )}
            </div>
          </fieldset>
        </div>

        <FilledField label="Learners instruction" required={isLearningActivity}>
          <textarea
            rows={2}
            value={draft.instructions}
            onChange={(event) => update({ instructions: event.target.value })}
            placeholder="Enter text"
            aria-required={isLearningActivity}
            className={`${filledControlClass} resize-y`}
          />
        </FilledField>

        <FileDropzone
          onFiles={(added) => update({ files: [...draft.files, ...added] })}
        />
        <FileList files={draft.files} onChange={(files) => update({ files })} />

        {error && (
          <p role="alert" className="text-center text-xs text-red-600">
            {error}
          </p>
        )}

        <div className="flex justify-center gap-2">
          {isNew ? (
            <button
              type="button"
              onClick={onClose}
              className={smallSecondaryButtonClass}
            >
              Cancel
            </button>
          ) : (
            <button
              type="button"
              onClick={onDelete}
              className={smallDangerButtonClass}
            >
              Delete
            </button>
          )}
          <button type="submit" className={smallButtonClass}>
            Save
          </button>
        </div>
      </form>
    </Modal>
  );
}
