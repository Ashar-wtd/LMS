"use client";

import { useState, type FormEvent } from "react";
import { Check, SquarePen } from "lucide-react";
import { compactControlBaseClass } from "@/components/ui/compact-field";

const iconButtonClass =
  "flex size-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";

interface EditableMinutesProps {
  /** What the time is, for screen readers, e.g. "trainer activity time of AS1". */
  label: string;
  value: number;
  onChange: (value: number) => void;
}

/** A number of minutes with a pencil button. The pencil swaps it for a number box. */
export function EditableMinutes({
  label,
  value,
  onChange,
}: EditableMinutesProps) {
  // The text in the box while editing, or `null` when not editing.
  const [draft, setDraft] = useState<string | null>(null);

  if (draft === null) {
    return (
      <span className="inline-flex items-center gap-2">
        <button
          // The keys keep the two buttons apart, so one click is not also
          // taken by the button that replaces it.
          key="edit"
          type="button"
          onClick={() => setDraft(String(value))}
          aria-label={`Edit ${label}`}
          className={iconButtonClass}
        >
          <SquarePen className="size-3.5" aria-hidden="true" />
        </button>
        {value}
      </span>
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const minutes = Math.floor(Number(draft));
    // Anything that is not a sensible number of minutes leaves the time as it was.
    if (Number.isFinite(minutes) && minutes >= 0) onChange(minutes);
    setDraft(null);
  }

  return (
    <form onSubmit={handleSubmit} className="inline-flex items-center gap-1.5">
      <input
        type="number"
        min={0}
        step={1}
        aria-label={`${label}, in minutes`}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        autoFocus
        className={`${compactControlBaseClass} w-16`}
      />
      <button
        key="done"
        type="submit"
        aria-label={`Save ${label}`}
        className={iconButtonClass}
      >
        <Check className="size-3.5" aria-hidden="true" />
      </button>
    </form>
  );
}
