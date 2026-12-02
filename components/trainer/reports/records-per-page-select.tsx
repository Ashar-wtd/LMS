"use client";

import { ChevronDown } from "lucide-react";
import { PAGE_SIZE_OPTIONS } from "@/lib/pagination";

interface RecordsPerPageSelectProps {
  /** `id` of the form this select belongs to. Changing it submits that form. */
  formId: string;
  value: number;
}

export function RecordsPerPageSelect({
  formId,
  value,
}: RecordsPerPageSelectProps) {
  const id = `${formId}-pageSize`;

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="text-xs text-neutral-900">
        Records per page:
      </label>
      <div className="relative">
        <select
          id={id}
          name="pageSize"
          form={formId}
          defaultValue={value}
          onChange={(event) => event.currentTarget.form?.requestSubmit()}
          className="h-7 appearance-none rounded-md border border-neutral-200 bg-white pl-2.5 pr-7 text-xs text-neutral-900 outline-none focus:border-neutral-900"
        >
          {PAGE_SIZE_OPTIONS.map((size) => (
            <option key={size} value={size}>
              {size}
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
