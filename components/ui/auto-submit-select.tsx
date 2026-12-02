"use client";

import { ChevronDown } from "lucide-react";

interface AutoSubmitSelectProps {
  /** `id` of the form this select belongs to. Changing it submits that form. */
  formId: string;
  /** Query parameter the value is sent as. */
  name: string;
  label: string;
  value: string | number;
  options: (string | number)[];
}

/** Small labelled dropdown that submits its form as soon as it changes. */
export function AutoSubmitSelect({
  formId,
  name,
  label,
  value,
  options,
}: AutoSubmitSelectProps) {
  const id = `${formId}-${name}`;

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="text-xs text-neutral-900">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={name}
          form={formId}
          defaultValue={value}
          onChange={(event) => event.currentTarget.form?.requestSubmit()}
          className="h-7 appearance-none rounded-md border border-neutral-200 bg-white pl-2.5 pr-7 text-xs text-neutral-900 outline-none focus:border-neutral-900"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-neutral-500"
        />
      </div>
    </div>
  );
}
