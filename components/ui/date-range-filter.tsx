"use client";

import { useId, useState, type FormEvent } from "react";

interface DateRange {
  dateFrom: string;
  dateTo: string;
}

interface DateRangeFilterProps {
  /** The range currently applied. */
  value: DateRange;
  /** Called with the chosen range when the button is pressed. */
  onApply: (range: DateRange) => void;
  /** Text of the button. */
  submitLabel?: string;
}

const labelClass = "text-xs text-neutral-900";
const inputClass =
  "h-8 rounded-md border border-neutral-200 bg-white px-2.5 text-xs text-neutral-900 outline-none focus:border-neutral-900";

/** "Date From / Date To / Submit" row for lists that filter in the browser. */
export function DateRangeFilter({
  value,
  onApply,
  submitLabel = "Submit",
}: DateRangeFilterProps) {
  const id = useId();
  const [draft, setDraft] = useState(value);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onApply(draft);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-wrap items-center gap-x-4 gap-y-3"
    >
      <div className="flex items-center gap-2">
        <label htmlFor={`${id}-from`} className={labelClass}>
          Date From:
        </label>
        <input
          id={`${id}-from`}
          type="date"
          value={draft.dateFrom}
          onChange={(event) =>
            setDraft({ ...draft, dateFrom: event.target.value })
          }
          className={inputClass}
        />
      </div>
      <div className="flex items-center gap-2">
        <label htmlFor={`${id}-to`} className={labelClass}>
          Date To:
        </label>
        <input
          id={`${id}-to`}
          type="date"
          value={draft.dateTo}
          onChange={(event) =>
            setDraft({ ...draft, dateTo: event.target.value })
          }
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        className="inline-flex h-8 items-center rounded-md bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        {submitLabel}
      </button>
    </form>
  );
}
