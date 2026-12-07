"use client";

import { useState, type FormEvent } from "react";
import {
  smallButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { FilledField, filledControlClass } from "@/components/ui/filled-field";
import { Modal } from "@/components/ui/modal";
import { getEntryError } from "@/lib/timesheets";
import type { TimesheetEntryDraft } from "@/types/timesheets";

interface EntryDialogProps {
  /** The entry to start from. Its `id` is "" for an entry that is being created. */
  entry: TimesheetEntryDraft;
  categories: string[];
  people: string[];
  onSave: (entry: TimesheetEntryDraft) => void;
  onClose: () => void;
}

/**
 * "Create Timesheet Entry" dialog, also used to edit an entry.
 * Render it only while it should be open, so each opening starts fresh.
 */
export function EntryDialog({
  entry,
  categories,
  people,
  onSave,
  onClose,
}: EntryDialogProps) {
  const [draft, setDraft] = useState(entry);
  const [error, setError] = useState<string | null>(null);

  function update(changes: Partial<TimesheetEntryDraft>) {
    setDraft((current) => ({ ...current, ...changes }));
    setError(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const problem = getEntryError(draft);
    if (problem) {
      setError(problem);
      return;
    }
    onSave(draft);
  }

  return (
    <Modal
      open
      size="lg"
      title={entry.id ? "Edit Timesheet Entry" : "Create Timesheet Entry"}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <FilledField label="Timesheet Entry:" required>
          <input
            type="text"
            value={draft.description}
            onChange={(event) => update({ description: event.target.value })}
            aria-required="true"
            className={filledControlClass}
          />
        </FilledField>

        <div className="grid gap-3 sm:grid-cols-2">
          <FilledField label="Select a category">
            <select
              value={draft.category}
              onChange={(event) => update({ category: event.target.value })}
              className={filledControlClass}
            >
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </FilledField>
          <FilledField label="Time spent by:">
            <select
              value={draft.spentBy}
              onChange={(event) => update({ spentBy: event.target.value })}
              className={filledControlClass}
            >
              {people.map((person) => (
                <option key={person}>{person}</option>
              ))}
            </select>
          </FilledField>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <FilledField label="Start Date">
            <input
              type="date"
              value={draft.startDate}
              onChange={(event) => update({ startDate: event.target.value })}
              className={filledControlClass}
            />
          </FilledField>
          <FilledField label="Start Time">
            <input
              type="time"
              value={draft.startTime}
              onChange={(event) => update({ startTime: event.target.value })}
              className={filledControlClass}
            />
          </FilledField>
          <FilledField label="Duration (minutes)">
            <input
              type="number"
              min={1}
              step={1}
              inputMode="numeric"
              value={draft.durationMinutes}
              onChange={(event) =>
                update({ durationMinutes: event.target.value })
              }
              className={filledControlClass}
            />
          </FilledField>

          <fieldset className="rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2.5">
            <legend className="sr-only">Activity type</legend>
            <p aria-hidden="true" className="text-xs text-neutral-800">
              Activity type
            </p>
            <div className="mt-1.5 space-y-1">
              {[true, false].map((isOffTheJob) => (
                <label
                  key={String(isOffTheJob)}
                  className="flex items-center gap-1.5 text-xs text-neutral-900"
                >
                  <input
                    type="radio"
                    name="entry-activity-type"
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

        {error && (
          <p role="alert" className="text-center text-xs text-red-600">
            {error}
          </p>
        )}

        <div className="flex justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className={smallSecondaryButtonClass}
          >
            Cancel
          </button>
          <button type="submit" className={smallButtonClass}>
            Save
          </button>
        </div>
      </form>
    </Modal>
  );
}
