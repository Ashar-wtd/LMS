"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { AddAimsDialog } from "@/components/trainer/learning-aims/add-aims-dialog";
import {
  AssignTemplateDialog,
  PlannedEndDateDialog,
} from "@/components/trainer/learning-aims/aim-dialogs";
import { smallButtonClass } from "@/components/ui/button-styles";
import {
  CompactField,
  compactControlBaseClass,
  compactControlClass,
} from "@/components/ui/compact-field";
import { EditButton } from "@/components/ui/editable-date";
import { Panel } from "@/components/ui/panel";
import { QuickFillBox } from "@/components/ui/quick-fill-box";
import { SaveBar } from "@/components/ui/save-bar";
import { formatOptionalDate } from "@/lib/format";
import { createAimRecord } from "@/lib/learning-aims";
import type {
  AimQuickFill,
  AimRecord,
  LearnerAims,
} from "@/types/learning-aims";

const EMPTY_QUICK_FILL: AimQuickFill = {
  startDate: "",
  plannedEndDate: "",
  registrationNumber: "",
  registrationDate: "",
  status: "",
  appliedStatusDate: "",
  certificateAppliedDate: "",
  actualCertificateDate: "",
};

/** The date boxes of the quick-fill box that sit after the status dropdown. */
const LATE_QUICK_FILL_DATES = [
  { key: "appliedStatusDate", label: "Applied Status Date" },
  { key: "certificateAppliedDate", label: "Certificate Applied Date" },
  { key: "actualCertificateDate", label: "Actual Certificate Date" },
] as const;

/** The date boxes of a learning aim that sit after its status dropdown. */
const LATE_AIM_DATES = [
  { key: "appliedStatusDate", label: "Applied Status Date" },
  { key: "achievedDate", label: "Achieved Date" },
  { key: "certificateAppliedDate", label: "Certificate Applied Date" },
  { key: "actualCertificateDate", label: "Actual Certificate Date" },
] as const;

interface AimsEditorProps {
  data: LearnerAims;
  /** Where "Cancel" goes: the Manage tab of the learner's portfolio. */
  cancelHref: string;
}

/**
 * The Learning Aims page: the qualification template, a quick-fill box, and
 * one card of dates per learning aim.
 * TODO: nothing here is sent to a server yet. `handleSave` is where the aims,
 * the template and the reasons for changed end dates should go to the API.
 */
export function AimsEditor({ data, cancelHref }: AimsEditorProps) {
  const [templateId, setTemplateId] = useState(data.templateId);
  // The template picked in the dropdown, until the dialog confirms or drops it.
  const [pendingTemplateId, setPendingTemplateId] = useState<string | null>(
    null,
  );
  const [aims, setAims] = useState(data.aims);
  const [quickFill, setQuickFill] = useState(EMPTY_QUICK_FILL);
  const [isAddingAims, setIsAddingAims] = useState(false);
  const [endDateAim, setEndDateAim] = useState<AimRecord | null>(null);
  // Why each changed planned end date was changed, by aim id.
  const [endDateReasons, setEndDateReasons] = useState<Record<string, string>>(
    {},
  );
  const [message, setMessage] = useState("");

  function updateAim(id: string, changes: Partial<AimRecord>) {
    setAims((current) =>
      current.map((aim) => (aim.id === id ? { ...aim, ...changes } : aim)),
    );
    setMessage("");
  }

  /** Copies every quick-fill box that has a value onto every learning aim. */
  function handleQuickFill() {
    const filled = Object.fromEntries(
      Object.entries(quickFill).filter(([, value]) => value !== ""),
    );
    setAims((current) => current.map((aim) => ({ ...aim, ...filled })));
    setMessage("");
  }

  /** Keeps the aims that are still chosen, and adds a blank record for each new one. */
  function handleAimsChosen(ids: string[]) {
    setAims((current) =>
      ids.flatMap((id) => {
        const existing = current.find((aim) => aim.id === id);
        const option = data.aimOptions.find((aim) => aim.id === id);
        return existing ?? (option ? createAimRecord(option) : []);
      }),
    );
    setIsAddingAims(false);
    setMessage("");
  }

  function handleSave() {
    setMessage(
      "The learning aims were not saved. Saving is not connected to a server yet.",
    );
  }

  return (
    <Panel title="Learning aims">
      <div className="space-y-4">
        <div>
          <label
            htmlFor="qualification-template"
            className="text-xs font-semibold text-neutral-900"
          >
            Assign Qualification Template:
          </label>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <select
              id="qualification-template"
              value={templateId}
              // A new choice only takes effect once the dialog is saved.
              onChange={(event) => setPendingTemplateId(event.target.value)}
              className={`${compactControlBaseClass} max-w-full`}
            >
              {data.templates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setIsAddingAims(true)}
              className={smallButtonClass}
            >
              Add More Learning Aims
              <Plus className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <QuickFillBox
          onApply={handleQuickFill}
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8"
        >
          <CompactField label="Start Date">
            <input
              type="date"
              value={quickFill.startDate}
              onChange={(event) =>
                setQuickFill({ ...quickFill, startDate: event.target.value })
              }
              className={compactControlClass}
            />
          </CompactField>
          <CompactField label="Planned end date">
            <input
              type="date"
              value={quickFill.plannedEndDate}
              onChange={(event) =>
                setQuickFill({
                  ...quickFill,
                  plannedEndDate: event.target.value,
                })
              }
              className={compactControlClass}
            />
          </CompactField>
          <CompactField label="Registration Number:">
            <input
              type="text"
              value={quickFill.registrationNumber}
              onChange={(event) =>
                setQuickFill({
                  ...quickFill,
                  registrationNumber: event.target.value,
                })
              }
              className={compactControlClass}
            />
          </CompactField>
          <CompactField label="Registration Date:">
            <input
              type="date"
              value={quickFill.registrationDate}
              onChange={(event) =>
                setQuickFill({
                  ...quickFill,
                  registrationDate: event.target.value,
                })
              }
              className={compactControlClass}
            />
          </CompactField>
          <CompactField label="Learning Aim Status:">
            <StatusSelect
              value={quickFill.status}
              statuses={data.statuses}
              onChange={(status) => setQuickFill({ ...quickFill, status })}
            />
          </CompactField>
          {LATE_QUICK_FILL_DATES.map(({ key, label }) => (
            <CompactField key={key} label={label}>
              <input
                type="date"
                value={quickFill[key]}
                onChange={(event) =>
                  setQuickFill({ ...quickFill, [key]: event.target.value })
                }
                className={compactControlClass}
              />
            </CompactField>
          ))}
        </QuickFillBox>

        {aims.length === 0 && (
          <p className="py-6 text-center text-xs text-neutral-500">
            This learner has no learning aims yet.
          </p>
        )}
        {aims.map((aim) => (
          <fieldset
            key={aim.id}
            className="rounded-lg border border-neutral-200 p-3"
          >
            <legend className="sr-only">{aim.name}</legend>
            <p
              aria-hidden="true"
              className="rounded-md bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-900"
            >
              {aim.name}
            </p>

            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
              <div className="flex flex-col justify-end gap-1.5">
                <p className="text-xs font-semibold leading-tight text-neutral-900">
                  Weighting (Number)
                </p>
                <p className="flex h-7 items-center text-xs text-neutral-900">
                  {aim.weighting} ({aim.weightingPercent.toFixed(2)}%)
                </p>
              </div>
              <CompactField label="Start Date">
                <input
                  type="date"
                  value={aim.startDate}
                  onChange={(event) =>
                    updateAim(aim.id, { startDate: event.target.value })
                  }
                  className={compactControlClass}
                />
              </CompactField>
              <div className="flex flex-col justify-end gap-1.5">
                <p className="text-xs font-semibold leading-tight text-neutral-900">
                  Planned end date
                </p>
                <p className="flex h-7 items-center gap-1.5 text-xs text-neutral-900">
                  {formatOptionalDate(aim.plannedEndDate) || "Not set"}
                  <EditButton
                    label={`Edit planned end date of ${aim.name}`}
                    onClick={() => setEndDateAim(aim)}
                  />
                </p>
              </div>
              <CompactField label="Registration Number:">
                <input
                  type="text"
                  value={aim.registrationNumber}
                  onChange={(event) =>
                    updateAim(aim.id, {
                      registrationNumber: event.target.value,
                    })
                  }
                  placeholder="Not set"
                  className={compactControlClass}
                />
              </CompactField>
              <CompactField label="Registration Date:">
                <input
                  type="date"
                  value={aim.registrationDate}
                  onChange={(event) =>
                    updateAim(aim.id, { registrationDate: event.target.value })
                  }
                  className={compactControlClass}
                />
              </CompactField>
              <CompactField label="Learning Aim Status:">
                <StatusSelect
                  value={aim.status}
                  statuses={data.statuses}
                  onChange={(status) => updateAim(aim.id, { status })}
                />
              </CompactField>
              {LATE_AIM_DATES.map(({ key, label }) => (
                <CompactField key={key} label={label}>
                  <input
                    type="date"
                    value={aim[key]}
                    onChange={(event) =>
                      updateAim(aim.id, { [key]: event.target.value })
                    }
                    className={compactControlClass}
                  />
                </CompactField>
              ))}
            </div>
          </fieldset>
        ))}

        <SaveBar
          onSave={handleSave}
          cancelHref={cancelHref}
          message={message}
        />
      </div>

      {pendingTemplateId && (
        <AssignTemplateDialog
          templates={data.templates}
          templateId={pendingTemplateId}
          onClose={() => setPendingTemplateId(null)}
          // TODO: the API should return the aims of the new template here.
          onSave={(id) => {
            setTemplateId(id);
            setPendingTemplateId(null);
            setMessage("");
          }}
        />
      )}
      {isAddingAims && (
        <AddAimsDialog
          options={data.aimOptions}
          selectedIds={aims.map(({ id }) => id)}
          onSave={handleAimsChosen}
          onClose={() => setIsAddingAims(false)}
        />
      )}
      {endDateAim && (
        <PlannedEndDateDialog
          aim={endDateAim}
          reasons={data.endDateReasons}
          defaultDate={data.newEndDateDefault}
          onClose={() => setEndDateAim(null)}
          onUpdate={(plannedEndDate, reason) => {
            updateAim(endDateAim.id, { plannedEndDate });
            setEndDateReasons({ ...endDateReasons, [endDateAim.id]: reason });
            setEndDateAim(null);
          }}
        />
      )}
    </Panel>
  );
}

interface StatusSelectProps {
  value: string;
  statuses: string[];
  onChange: (status: string) => void;
}

/** Learning aim status dropdown. Its first choice, "Not set", is the empty value. */
function StatusSelect({ value, statuses, onChange }: StatusSelectProps) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={compactControlClass}
    >
      <option value="">Not set</option>
      {statuses.map((status) => (
        <option key={status}>{status}</option>
      ))}
    </select>
  );
}
