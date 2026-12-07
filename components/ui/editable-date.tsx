"use client";

import { useState } from "react";
import { Check, SquarePen } from "lucide-react";
import { compactControlBaseClass } from "@/components/ui/compact-field";
import { formatOptionalDate } from "@/lib/format";

const iconButtonClass =
  "flex size-6 shrink-0 items-center justify-center rounded-md bg-neutral-900 text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";

interface EditableDateProps {
  /** What the date is, for screen readers, e.g. "Planned start date of Unit 01". */
  label: string;
  /** ISO date, "YYYY-MM-DD", or "" when not set. */
  value: string;
  onChange: (value: string) => void;
}

/** A date shown as text with a pencil button. The pencil swaps it for a date box. */
export function EditableDate({ label, value, onChange }: EditableDateProps) {
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <span className="flex items-center gap-1.5">
        <input
          type="date"
          aria-label={label}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoFocus
          className={`${compactControlBaseClass} w-32`}
        />
        <button
          // The keys keep the two buttons apart, so one click is not also
          // taken by the button that replaces it.
          key="done"
          type="button"
          onClick={() => setIsEditing(false)}
          aria-label={`Finish editing ${label}`}
          className={iconButtonClass}
        >
          <Check className="size-3.5" aria-hidden="true" />
        </button>
      </span>
    );
  }

  return (
    <span className="flex items-center gap-1.5 text-xs text-neutral-900">
      {formatOptionalDate(value) || "Not set"}
      <EditButton label={`Edit ${label}`} onClick={() => setIsEditing(true)} />
    </span>
  );
}

interface EditButtonProps {
  label: string;
  onClick: () => void;
}

/** Small black pencil button. */
export function EditButton({ label, onClick }: EditButtonProps) {
  return (
    <button
      key="edit"
      type="button"
      onClick={onClick}
      aria-label={label}
      className={iconButtonClass}
    >
      <SquarePen className="size-3.5" aria-hidden="true" />
    </button>
  );
}
