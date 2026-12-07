"use client";

import { useState, type FormEvent } from "react";
import { smallButtonClass } from "@/components/ui/button-styles";
import { FileDropzone } from "@/components/ui/file-dropzone";
import { FileList } from "@/components/ui/file-list";
import { FilledField, filledControlClass } from "@/components/ui/filled-field";
import { Modal } from "@/components/ui/modal";
import { getReviewPlanError } from "@/lib/progress-reviews";
import type {
  ProgressReviewOptions,
  ReviewPlan,
} from "@/types/progress-reviews";

interface PlanAllReviewsDialogProps {
  /** Date both date boxes start on. */
  defaultDate: string;
  options: ProgressReviewOptions;
  onSave: (plan: ReviewPlan) => void;
  onClose: () => void;
}

/**
 * "Plan All Review": schedules a review every few weeks between two dates.
 * Render it only while it should be open, so each opening starts fresh.
 */
export function PlanAllReviewsDialog({
  defaultDate,
  options,
  onSave,
  onClose,
}: PlanAllReviewsDialogProps) {
  const [plan, setPlan] = useState<ReviewPlan>({
    startDate: defaultDate,
    planTo: defaultDate,
    everyWeeks: options.frequenciesInWeeks.at(-1) ?? 12,
    visitType: options.planVisitTypes[0],
    instructions: "",
    files: [],
  });
  const [error, setError] = useState<string | null>(null);

  function update(changes: Partial<ReviewPlan>) {
    setPlan((current) => ({ ...current, ...changes }));
    setError(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const problem = getReviewPlanError(plan);
    if (problem) {
      setError(problem);
      return;
    }
    onSave(plan);
  }

  return (
    <Modal open size="lg" title="Plan All Review" onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <FilledField label="Start Date">
            <input
              type="date"
              value={plan.startDate}
              onChange={(event) => update({ startDate: event.target.value })}
              className={filledControlClass}
            />
          </FilledField>
          <FilledField label="Plan to">
            <input
              type="date"
              value={plan.planTo}
              onChange={(event) => update({ planTo: event.target.value })}
              className={filledControlClass}
            />
          </FilledField>
          <FilledField label="Every">
            <select
              value={plan.everyWeeks}
              onChange={(event) =>
                update({ everyWeeks: Number(event.target.value) })
              }
              className={filledControlClass}
            >
              {options.frequenciesInWeeks.map((weeks) => (
                <option key={weeks} value={weeks}>
                  {weeks} weeks
                </option>
              ))}
            </select>
          </FilledField>
          <FilledField label="Visit type">
            <select
              value={plan.visitType}
              onChange={(event) => update({ visitType: event.target.value })}
              className={filledControlClass}
            >
              {options.planVisitTypes.map((visitType) => (
                <option key={visitType}>{visitType}</option>
              ))}
            </select>
          </FilledField>
        </div>

        <FilledField label="Learners instruction">
          <textarea
            rows={2}
            value={plan.instructions}
            onChange={(event) => update({ instructions: event.target.value })}
            placeholder="Enter text"
            className={`${filledControlClass} resize-y`}
          />
        </FilledField>

        <FileDropzone
          onFiles={(added) => update({ files: [...plan.files, ...added] })}
        />
        <FileList files={plan.files} onChange={(files) => update({ files })} />

        {error && (
          <p role="alert" className="text-center text-xs text-red-600">
            {error}
          </p>
        )}

        <div className="flex justify-center">
          <button type="submit" className={smallButtonClass}>
            Save
          </button>
        </div>
      </form>
    </Modal>
  );
}
