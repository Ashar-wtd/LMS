"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { CircleHelp, Upload } from "lucide-react";
import { JournalSections } from "@/components/learner/journals/journal-sections";
import {
  smallButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { FilledField, filledControlClass } from "@/components/ui/filled-field";
import { InlineSelect } from "@/components/ui/inline-select";
import { LongTextField } from "@/components/ui/long-text-field";
import { MultiSelectMenu } from "@/components/ui/multi-select-menu";
import { JOURNAL_PRIVACY_LABELS, REFLECTION_HELP } from "@/config/journals";
import { formatCriterion } from "@/lib/criteria-tree";
import { getJournalError } from "@/lib/journals";
import type {
  JournalActivity,
  JournalDraft,
  JournalPrivacy,
} from "@/types/journals";
import type { Criterion } from "@/types/templates";

const groupBoxClass =
  "rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2.5";
const numberBoxClass =
  "h-7 w-14 rounded border border-neutral-300 bg-white px-1.5 text-center text-sm text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-900";

interface JournalFormProps {
  /** What the form starts with: an empty draft, or the journal being edited. */
  initialDraft: JournalDraft;
  categories: string[];
  activities: JournalActivity[];
  criteria: Criterion[];
  /** Text of the black button: "Create" or "Update". */
  submitLabel: string;
  /** Receives the draft once it is complete. */
  onSubmit: (draft: JournalDraft) => void;
  onCancel: () => void;
}

/**
 * The boxes of a learning journal. The same form writes a new journal on the
 * timeline and edits a saved one in the pop-up. Render it with a `key` so it
 * starts fresh for each journal.
 */
export function JournalForm({
  initialDraft,
  categories,
  activities,
  criteria,
  submitLabel,
  onSubmit,
  onCancel,
}: JournalFormProps) {
  const ids = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState(initialDraft);
  const [error, setError] = useState<string | null>(null);

  function update(changes: Partial<JournalDraft>) {
    setDraft((current) => ({ ...current, ...changes }));
    setError(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // The form can sit inside another one, which must not be submitted too.
    event.stopPropagation();

    const problem = getJournalError(draft);
    if (problem) {
      setError(problem);
      return;
    }
    onSubmit(draft);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <FilledField label="Title">
        <input
          type="text"
          value={draft.title}
          onChange={(event) => update({ title: event.target.value })}
          placeholder="Text"
          className={filledControlClass}
        />
      </FilledField>

      <FilledField label="Select a category">
        <select
          value={draft.category}
          onChange={(event) => update({ category: event.target.value })}
          className={filledControlClass}
        >
          <option value="">Select</option>
          {categories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </FilledField>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <FilledField label="Date">
          <input
            type="date"
            value={draft.date}
            onChange={(event) => update({ date: event.target.value })}
            className={filledControlClass}
          />
        </FilledField>

        <FilledField label="Time started">
          <input
            type="time"
            value={draft.startTime}
            onChange={(event) => update({ startTime: event.target.value })}
            className={filledControlClass}
          />
        </FilledField>

        <div
          role="group"
          aria-labelledby={`${ids}-duration`}
          className={groupBoxClass}
        >
          <p id={`${ids}-duration`} className="text-xs text-neutral-800">
            Duration
          </p>
          <div className="mt-1 flex items-center gap-1.5 text-sm text-neutral-900">
            <input
              type="number"
              min={0}
              step={1}
              inputMode="numeric"
              aria-label="Duration, hours"
              placeholder="HH"
              value={draft.durationHours}
              onChange={(event) =>
                update({ durationHours: event.target.value })
              }
              className={numberBoxClass}
            />
            :
            <input
              type="number"
              min={0}
              max={59}
              step={1}
              inputMode="numeric"
              aria-label="Duration, minutes"
              placeholder="MM"
              value={draft.durationMinutes}
              onChange={(event) =>
                update({ durationMinutes: event.target.value })
              }
              className={numberBoxClass}
            />
          </div>
        </div>

        <fieldset className={groupBoxClass}>
          {/* The legend is for screen readers. The same text is shown by the paragraph. */}
          <legend className="sr-only">Activity type</legend>
          <p aria-hidden="true" className="text-xs text-neutral-800">
            Activity type
          </p>
          <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1.5">
            {[true, false].map((isOffTheJob) => (
              <label
                key={String(isOffTheJob)}
                className="flex items-center gap-1.5 text-sm text-neutral-900"
              >
                <input
                  type="radio"
                  name={`${ids}-activity-type`}
                  checked={draft.isOffTheJob === isOffTheJob}
                  onChange={() => update({ isOffTheJob })}
                  className="size-3.5 accent-neutral-900"
                />
                {isOffTheJob ? "Off the job" : "On the job"}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="relative">
        <LongTextField
          label="Reflection"
          hideLabel
          name="reflection"
          rows={4}
          placeholder="Type your reflection here"
          value={draft.reflection}
          onChange={(reflection) => update({ reflection })}
        />
        <span
          title={REFLECTION_HELP}
          className="absolute right-3 top-3 text-neutral-700"
        >
          <CircleHelp className="size-4" aria-hidden="true" />
          <span className="sr-only">{REFLECTION_HELP}</span>
        </span>
      </div>

      <JournalSections
        files={draft.files}
        newFiles={draft.newFiles}
        activityRefs={draft.activityRefs}
        criteriaIds={draft.criteriaIds}
        activities={activities}
        criteria={criteria}
        onRemove={(kind, key) => {
          if (kind === "file") {
            update({ files: draft.files.filter(({ url }) => url !== key) });
          } else if (kind === "newFile") {
            update({
              newFiles: draft.newFiles.filter(
                (_, index) => String(index) !== key,
              ),
            });
          } else if (kind === "activity") {
            update({
              activityRefs: draft.activityRefs.filter((ref) => ref !== key),
            });
          } else {
            update({
              criteriaIds: draft.criteriaIds.filter((id) => id !== key),
            });
          }
        }}
      />

      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <MultiSelectMenu
            label="Criteria"
            align="left"
            options={criteria.map((criterion) => ({
              value: criterion.id,
              label: formatCriterion(criterion),
            }))}
            selected={draft.criteriaIds}
            onChange={(criteriaIds) => update({ criteriaIds })}
          />
          <MultiSelectMenu
            label="Link activity"
            align="left"
            options={activities.map(({ ref, title }) => ({
              value: ref,
              label: `[${ref}] ${title}`,
            }))}
            selected={draft.activityRefs}
            onChange={(activityRefs) => update({ activityRefs })}
          />
          <InlineSelect
            label="Privacy:"
            value={draft.privacy}
            onChange={(privacy) =>
              update({ privacy: privacy as JournalPrivacy })
            }
            options={Object.entries(JOURNAL_PRIVACY_LABELS).map(
              ([value, label]) => ({ value, label }),
            )}
          />
          <input
            ref={fileInputRef}
            type="file"
            multiple
            hidden
            aria-label="Upload files to the journal"
            onChange={(event) => {
              update({
                newFiles: [
                  ...draft.newFiles,
                  ...Array.from(event.target.files ?? []),
                ],
              });
              // Lets the same file be picked again after it is removed.
              event.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={smallButtonClass}
          >
            <Upload className="size-3.5" aria-hidden="true" />
            Upload file
          </button>
        </div>

        <div className="ml-auto flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            className={smallSecondaryButtonClass}
          >
            Cancel
          </button>
          <button type="submit" className={smallButtonClass}>
            {submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}
