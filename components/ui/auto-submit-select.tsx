"use client";

import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

type SelectOption = string | number | { value: string; label: string };

interface AutoSubmitSelectProps {
  /** `id` of the form this select belongs to. Changing it submits that form. */
  formId: string;
  /** Query parameter the value is sent as. */
  name: string;
  label: string;
  value: string | number;
  /** Plain values, or value and label pairs when the two differ. */
  options: SelectOption[];
  /** Put the label above the dropdown instead of beside it. */
  stacked?: boolean;
}

/** Small labelled dropdown that submits its form as soon as it changes. */
export function AutoSubmitSelect({
  formId,
  name,
  label,
  value,
  options,
  stacked = false,
}: AutoSubmitSelectProps) {
  const id = `${formId}-${name}`;

  return (
    <div className={cn("flex gap-2", stacked ? "flex-col" : "items-center")}>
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
          className={cn(
            "h-7 appearance-none rounded-md border border-neutral-200 bg-white pl-2.5 pr-7 text-xs text-neutral-900 outline-none focus:border-neutral-900",
            stacked && "w-full min-w-48",
          )}
        >
          {options.map((option) => {
            const { value: optionValue, label: optionLabel } =
              typeof option === "object"
                ? option
                : { value: option, label: option };

            return (
              <option key={optionValue} value={optionValue}>
                {optionLabel}
              </option>
            );
          })}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-neutral-500"
        />
      </div>
    </div>
  );
}
