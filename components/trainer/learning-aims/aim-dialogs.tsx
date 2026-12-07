"use client";

import { useState, type FormEvent } from "react";
import {
  smallButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { compactControlBaseClass } from "@/components/ui/compact-field";
import { FilledField, filledControlClass } from "@/components/ui/filled-field";
import { Modal } from "@/components/ui/modal";
import { formatShortDate } from "@/lib/format";
import type {
  AimRecord,
  QualificationTemplateOption,
} from "@/types/learning-aims";

/** "Cancel" and the black button at the foot of a dialog. */
function DialogButtons({
  confirmLabel,
  onCancel,
}: {
  confirmLabel: string;
  onCancel: () => void;
}) {
  return (
    <div className="flex justify-center gap-2">
      <button
        type="button"
        onClick={onCancel}
        className={smallSecondaryButtonClass}
      >
        Cancel
      </button>
      <button type="submit" className={smallButtonClass}>
        {confirmLabel}
      </button>
    </div>
  );
}

interface PlannedEndDateDialogProps {
  aim: AimRecord;
  reasons: string[];
  /** Date the "New Date" box starts on. */
  defaultDate: string;
  onUpdate: (newDate: string, reason: string) => void;
  onClose: () => void;
}

/** "Edit Planned end date": a new date and the reason for the change. Render it only while open. */
export function PlannedEndDateDialog({
  aim,
  reasons,
  defaultDate,
  onUpdate,
  onClose,
}: PlannedEndDateDialogProps) {
  const [reason, setReason] = useState(reasons[0]);
  const [newDate, setNewDate] = useState(defaultDate);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!newDate) {
      setError("Enter the new planned end date.");
      return;
    }
    onUpdate(newDate, reason);
  }

  return (
    <Modal open size="lg" title="Edit Planned end date" onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="space-y-1 text-xs text-neutral-900">
          <p>
            You are about to change the planned end date for the learning aim ‘
            {aim.name}’
          </p>
          <p>
            Current planned end date:{" "}
            {aim.plannedEndDate
              ? formatShortDate(aim.plannedEndDate)
              : "Not set"}
          </p>
          <p>
            You’ll need to save the Learning Aims page to register your new date
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <FilledField label="Reason for change">
            <select
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              className={filledControlClass}
            >
              {reasons.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </FilledField>
          <FilledField label="New Date">
            <input
              type="date"
              value={newDate}
              onChange={(event) => {
                setNewDate(event.target.value);
                setError(null);
              }}
              className={filledControlClass}
            />
          </FilledField>
        </div>

        {error && (
          <p role="alert" className="text-center text-xs text-red-600">
            {error}
          </p>
        )}
        <DialogButtons confirmLabel="Update" onCancel={onClose} />
      </form>
    </Modal>
  );
}

interface AssignTemplateDialogProps {
  templates: QualificationTemplateOption[];
  /** The template picked in the dropdown that opened the dialog. */
  templateId: string;
  onSave: (templateId: string, onlyUpdateExisting: boolean) => void;
  onClose: () => void;
}

/** "Assign Qualification Template": confirms a change of template. Render it only while open. */
export function AssignTemplateDialog({
  templates,
  templateId: initialTemplateId,
  onSave,
  onClose,
}: AssignTemplateDialogProps) {
  const [templateId, setTemplateId] = useState(initialTemplateId);
  const [onlyUpdateExisting, setOnlyUpdateExisting] = useState(false);

  return (
    <Modal open title="Assign Qualification Template:" onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSave(templateId, onlyUpdateExisting);
        }}
        className="space-y-3"
      >
        <select
          aria-label="Qualification template"
          value={templateId}
          onChange={(event) => setTemplateId(event.target.value)}
          className={`${compactControlBaseClass} w-56 max-w-full`}
        >
          {templates.map((template) => (
            <option key={template.id} value={template.id}>
              {template.name}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-xs text-neutral-900">
          <input
            type="checkbox"
            checked={onlyUpdateExisting}
            onChange={(event) => setOnlyUpdateExisting(event.target.checked)}
            className="size-4 accent-neutral-900"
          />
          Only update existing learning aims
        </label>
        <p className="text-xs text-neutral-900">
          The tutors and IQAs assigned to any existing units will be retained.
        </p>
        <DialogButtons confirmLabel="Save" onCancel={onClose} />
      </form>
    </Modal>
  );
}
