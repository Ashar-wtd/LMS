"use client";

import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  primaryButtonClass,
  secondaryButtonClass,
  smallButtonClass,
} from "@/components/ui/button-styles";
import {
  CompactField,
  compactControlClass,
} from "@/components/ui/compact-field";
import { EditButton } from "@/components/ui/editable-date";
import { formatShortDate } from "@/lib/format";
import type { SupportEntry } from "@/types/learning-support";

interface ActivityTrackerProps {
  entries: SupportEntry[];
  learningAimStatuses: string[];
  /** Date a new entry starts on. */
  newEntryDate: string;
  onChange: (entries: SupportEntry[]) => void;
}

/**
 * "Activity Tracker": the support given to the learner, one line per date.
 * "Add tracker" and the pencil open a small form inside the box.
 */
export function ActivityTracker({
  entries,
  learningAimStatuses,
  newEntryDate,
  onChange,
}: ActivityTrackerProps) {
  // The entry in the small form. Its `id` is "" while a new one is being added.
  const [draft, setDraft] = useState<SupportEntry | null>(null);

  function handleSave(saved: SupportEntry) {
    onChange(
      saved.id
        ? entries.map((entry) => (entry.id === saved.id ? saved : entry))
        : [...entries, { ...saved, id: crypto.randomUUID() }],
    );
    setDraft(null);
  }

  return (
    <div className="space-y-3 rounded-lg border border-neutral-300 p-3">
      <button
        type="button"
        onClick={() =>
          setDraft({
            id: "",
            dateOfSupport: newEntryDate,
            review: "",
            isClaimedThisMonth: false,
            learningAimStatus: "",
          })
        }
        disabled={draft !== null}
        className={smallButtonClass}
      >
        Add tracker
        <Plus className="size-3.5" aria-hidden="true" />
      </button>

      {draft && (
        <EntryForm
          // A new key makes the form start fresh for each entry.
          key={draft.id || "new"}
          entry={draft}
          learningAimStatuses={learningAimStatuses}
          onSave={handleSave}
          onCancel={() => setDraft(null)}
        />
      )}

      {entries.length > 0 && (
        <div className="overflow-x-auto rounded-lg bg-neutral-100 px-3 py-2">
          <table className="w-full min-w-[40rem] border-collapse text-left text-xs text-neutral-900">
            <thead>
              <tr>
                <th scope="col" className="py-1.5 pr-3 font-semibold">
                  Date of Support
                </th>
                <th scope="col" className="py-1.5 pr-3 font-semibold">
                  Review on progress and Additional Support
                </th>
                <th scope="col" className="py-1.5 pr-3 font-semibold">
                  Claim this month
                </th>
                <th scope="col" className="py-1.5 pr-3 font-semibold">
                  Learning Aim Status
                </th>
                <th scope="col" className="py-1.5 font-semibold">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => {
                const name = `entry of ${formatShortDate(entry.dateOfSupport)}`;

                return (
                  <tr key={entry.id}>
                    <td className="py-1.5 pr-3">
                      {formatShortDate(entry.dateOfSupport)}
                    </td>
                    <td className="max-w-xs py-1.5 pr-3">{entry.review}</td>
                    <td className="py-1.5 pr-3">
                      {entry.isClaimedThisMonth ? "Yes" : "No"}
                    </td>
                    <td className="py-1.5 pr-3">
                      {entry.learningAimStatus || "Not set"}
                    </td>
                    <td className="py-1.5">
                      <span className="flex gap-1.5">
                        <EditButton
                          label={`Edit ${name}`}
                          onClick={() => setDraft(entry)}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            onChange(
                              entries.filter((other) => other.id !== entry.id),
                            )
                          }
                          aria-label={`Delete ${name}`}
                          className="flex size-6 items-center justify-center rounded-md bg-red-500 text-white hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                        </button>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

interface EntryFormProps {
  entry: SupportEntry;
  learningAimStatuses: string[];
  onSave: (entry: SupportEntry) => void;
  onCancel: () => void;
}

/** The small grey form for one tracker entry. */
function EntryForm({
  entry,
  learningAimStatuses,
  onSave,
  onCancel,
}: EntryFormProps) {
  const [draft, setDraft] = useState(entry);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // The tracker sits inside the main form's markup, but saves on its own.
    event.stopPropagation();

    if (!draft.dateOfSupport) {
      setError("Enter the date of support.");
      return;
    }
    if (!draft.review.trim()) {
      setError("Enter the review on progress and additional support.");
      return;
    }
    onSave({ ...draft, review: draft.review.trim() });
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg bg-neutral-100 p-3"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1.4fr_auto_1fr]">
        <CompactField label="Date of Support">
          <input
            type="date"
            value={draft.dateOfSupport}
            onChange={(event) => {
              setDraft({ ...draft, dateOfSupport: event.target.value });
              setError(null);
            }}
            className={compactControlClass}
          />
        </CompactField>
        <CompactField label="Review on progress and Additional Support">
          <input
            type="text"
            value={draft.review}
            onChange={(event) => {
              setDraft({ ...draft, review: event.target.value });
              setError(null);
            }}
            className={compactControlClass}
          />
        </CompactField>
        <div className="flex flex-col justify-end gap-1.5">
          <p className="text-xs font-semibold leading-tight text-neutral-900">
            Claim this month
          </p>
          <label className="flex h-7 items-center gap-2 text-xs text-neutral-900">
            <input
              type="checkbox"
              checked={draft.isClaimedThisMonth}
              onChange={(event) =>
                setDraft({ ...draft, isClaimedThisMonth: event.target.checked })
              }
              aria-label="Claim this month"
              className="size-4 accent-neutral-900"
            />
            Check
          </label>
        </div>
        <CompactField label="Learning Aim Status:">
          <select
            value={draft.learningAimStatus}
            onChange={(event) =>
              setDraft({ ...draft, learningAimStatus: event.target.value })
            }
            className={compactControlClass}
          >
            <option value="">Select</option>
            {learningAimStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </CompactField>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-xs text-red-600">
          {error}
        </p>
      )}
      <div className="mt-3 flex gap-2">
        <button type="submit" className={primaryButtonClass}>
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className={secondaryButtonClass}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
