"use client";

import { useState, type FormEvent } from "react";
import { smallButtonClass } from "@/components/ui/button-styles";
import { Panel } from "@/components/ui/panel";
import { formatHours, formatOptionalValue } from "@/lib/timesheets";
import type { EditableOffTheJobPlan, OffTheJobPlan } from "@/types/timesheets";

const FORM_ID = "off-the-job-form";

/** The three boxes shown while editing, in the order the design lists them. */
const EDITABLE_FIELDS: { key: keyof EditableOffTheJobPlan; label: string }[] = [
  { key: "plannedHours", label: "Planned OTJ (Hrs):" },
  { key: "durationWeeks", label: "Duration (Wks):" },
  { key: "contractualHoursPerWeek", label: "Contractual Hrs per Wk:" },
];

type Drafts = Record<keyof EditableOffTheJobPlan, string>;

interface OffTheJobPanelProps {
  plan: OffTheJobPlan;
  /** Off-the-job minutes recorded so far, and the day of the latest entry. */
  actualMinutes: number;
  lastActivityDate: string | null;
  /** Saves the edited figures. Leave out to show the figures without "Edit". */
  onSave?: (changes: EditableOffTheJobPlan) => void;
}

/** "Off The Job": the programme's figures as tiles, and three boxes to edit them when that is allowed. */
export function OffTheJobPanel({
  plan,
  actualMinutes,
  lastActivityDate,
  onSave,
}: OffTheJobPanelProps) {
  const [drafts, setDrafts] = useState<Drafts | null>(null);
  const [error, setError] = useState<string | null>(null);
  const isEditing = drafts !== null;

  const actualHours = actualMinutes / 60;
  const tiles = [
    {
      label: "Planned OTJ (Hrs):",
      value: formatOptionalValue(plan.plannedHours),
    },
    {
      label: "Actual OTJ (Hrs):",
      value: actualMinutes > 0 ? formatHours(actualHours) : "Not Set",
    },
    {
      label: "% of Planned OTJ:",
      value:
        plan.plannedHours && actualMinutes > 0
          ? `${Math.round((actualHours / plan.plannedHours) * 100)}%`
          : "Not Set",
    },
    {
      label: "Last OTJ Activity:",
      value: formatOptionalValue(lastActivityDate),
    },
    {
      label: "Expected OTJ To Date (Hrs):",
      value: formatOptionalValue(plan.expectedToDateHours),
    },
    {
      label: "Duration (Wks):",
      value: formatOptionalValue(plan.durationWeeks),
    },
    {
      label: "Minimum OTJ (Hrs):",
      value: formatOptionalValue(plan.minimumHours),
    },
  ];

  function startEditing() {
    setDrafts({
      plannedHours: String(plan.plannedHours ?? ""),
      durationWeeks: String(plan.durationWeeks ?? ""),
      contractualHoursPerWeek: String(plan.contractualHoursPerWeek ?? ""),
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!drafts) return;

    // An empty box clears the figure. Anything else must be zero or more.
    const values = EDITABLE_FIELDS.map(({ key }) =>
      drafts[key].trim() === "" ? null : Number(drafts[key]),
    );
    if (values.some((value) => value !== null && !(value >= 0))) {
      setError("Enter each figure as a number, zero or more.");
      return;
    }

    const [plannedHours, durationWeeks, contractualHoursPerWeek] = values;
    onSave?.({ plannedHours, durationWeeks, contractualHoursPerWeek });
    setDrafts(null);
    setError(null);
  }

  return (
    <Panel
      title="Off The Job"
      action={
        // The keys keep these as two separate buttons. Without them the click
        // on "Edit" would carry on into the "Save" button that replaces it.
        isEditing ? (
          <button
            key="save"
            type="submit"
            form={FORM_ID}
            className={smallButtonClass}
          >
            Save
          </button>
        ) : (
          onSave && (
            <button
              key="edit"
              type="button"
              onClick={startEditing}
              className={smallButtonClass}
            >
              Edit
            </button>
          )
        )
      }
    >
      {isEditing ? (
        <form id={FORM_ID} onSubmit={handleSubmit} noValidate>
          <div className="flex flex-wrap gap-3">
            {EDITABLE_FIELDS.map(({ key, label }) => (
              <label
                key={key}
                className="rounded-lg bg-neutral-100 px-3 py-2.5 text-xs text-neutral-900"
              >
                {label}
                <input
                  type="number"
                  min={0}
                  step="any"
                  inputMode="decimal"
                  value={drafts[key]}
                  onChange={(event) => {
                    setDrafts({ ...drafts, [key]: event.target.value });
                    setError(null);
                  }}
                  className="mt-1.5 block h-8 w-24 rounded-md border border-neutral-300 bg-white px-2 text-sm text-neutral-900 outline-none focus:border-neutral-900"
                />
              </label>
            ))}
          </div>
          {error && (
            <p role="alert" className="mt-2 text-xs text-red-600">
              {error}
            </p>
          )}
          <p className="mt-3 text-xs text-neutral-900">
            Please refer to the latest guidelines published by the ESFA when
            calculating the Planned Off-The-Job hours for the entire
            apprenticeship programme.
          </p>
        </form>
      ) : (
        <dl className="flex flex-wrap gap-3">
          {tiles.map(({ label, value }) => (
            <div
              key={label}
              className="flex-1 basis-32 rounded-lg bg-neutral-100 px-3 py-2.5"
            >
              <dt className="whitespace-nowrap text-xs text-neutral-900">
                {label}
              </dt>
              <dd className="mt-1 text-base font-semibold text-neutral-900">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </Panel>
  );
}
