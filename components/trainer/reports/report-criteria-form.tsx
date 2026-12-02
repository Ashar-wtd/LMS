import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

const labelClass = "mb-1.5 block text-xs font-medium text-neutral-900";
const controlClass =
  "h-8 rounded-md border border-neutral-200 bg-white px-2.5 text-xs text-neutral-900 outline-none focus:border-neutral-900";

interface ReportCriteriaFormProps {
  /** `id` of the form, so controls elsewhere on the page can belong to it. */
  id: string;
  /** The criteria fields: CriteriaDateField and CriteriaSelectField. */
  children: ReactNode;
}

/**
 * "Select Report Criteria" box.
 * It is a plain GET form: "Apply" puts the choices in the URL and the page
 * reads them back from there. Submitting it also returns to the first page of
 * results.
 */
export function ReportCriteriaForm({ id, children }: ReportCriteriaFormProps) {
  return (
    <form id={id} method="get" className="rounded-lg bg-neutral-100 p-4">
      <h2 className="text-sm font-semibold text-neutral-900">
        Select Report Criteria
      </h2>

      <div className="mt-3 flex flex-wrap items-end gap-3">
        {children}
        <button
          type="submit"
          className="inline-flex h-8 items-center rounded-md bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          Apply
        </button>
      </div>
    </form>
  );
}

interface CriteriaFieldProps {
  /** Query parameter the value is sent as. */
  name: string;
  label: string;
  /** The value currently applied. */
  defaultValue: string;
}

export function CriteriaDateField({
  name,
  label,
  defaultValue,
}: CriteriaFieldProps) {
  const id = `criteria-${name}`;

  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input
        id={id}
        name={name}
        type="date"
        defaultValue={defaultValue}
        className={controlClass}
      />
    </div>
  );
}

export interface CriteriaOption {
  value: string;
  label: string;
}

interface CriteriaSelectFieldProps extends CriteriaFieldProps {
  options: CriteriaOption[];
}

export function CriteriaSelectField({
  name,
  label,
  defaultValue,
  options,
}: CriteriaSelectFieldProps) {
  const id = `criteria-${name}`;

  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={name}
          defaultValue={defaultValue}
          className={`${controlClass} max-w-52 appearance-none pr-7`}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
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
