import { ArrowRight, ChevronDown } from "lucide-react";
import type {
  FormInstanceFilterOptions,
  FormInstanceFilters,
  SelectOption,
} from "@/types/learner-forms";

interface InstanceFiltersProps {
  /** The filters currently applied, shown as the starting values. */
  filters: FormInstanceFilters;
  options: FormInstanceFilterOptions;
}

const labelClass = "mb-1.5 block text-xs text-neutral-900";
const controlClass =
  "h-8 w-full rounded-md border border-neutral-200 bg-white px-2.5 text-xs text-neutral-900 outline-none focus:border-neutral-900";

/**
 * Filter bar for the Learner Forms page.
 * It is a plain GET form: "Submit" puts the choices in the URL, and the page
 * reads them back from there. It works without JavaScript.
 */
export function InstanceFilters({ filters, options }: InstanceFiltersProps) {
  return (
    <form method="get" className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <div>
          <label htmlFor="dateFrom" className={labelClass}>
            Date From:
          </label>
          <input
            id="dateFrom"
            name="dateFrom"
            type="date"
            defaultValue={filters.dateFrom}
            className={controlClass}
          />
        </div>

        <div>
          <label htmlFor="dateTo" className={labelClass}>
            Date To:
          </label>
          <input
            id="dateTo"
            name="dateTo"
            type="date"
            defaultValue={filters.dateTo}
            className={controlClass}
          />
        </div>

        <FilterSelect
          name="formId"
          label="Form:"
          anyLabel="All Forms"
          options={options.forms}
          defaultValue={filters.formId}
          className="w-full sm:w-64"
        />
        <FilterSelect
          name="cohortId"
          label="Select Cohort:"
          anyLabel="All Cohorts"
          options={options.cohorts}
          defaultValue={filters.cohortId}
          className="w-full sm:w-40"
        />
        <FilterSelect
          name="learnerId"
          label="Select learner:"
          anyLabel="All Learners"
          options={options.learners}
          defaultValue={filters.learnerId}
          className="w-full sm:w-40"
        />
      </div>

      <button
        type="submit"
        className="inline-flex h-8 items-center gap-1.5 rounded-md bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        Submit
        <ArrowRight className="size-3.5" aria-hidden="true" />
      </button>
    </form>
  );
}

interface FilterSelectProps {
  name: string;
  label: string;
  /** Text of the first option, which clears the filter. */
  anyLabel: string;
  options: SelectOption[];
  defaultValue: string;
  className?: string;
}

function FilterSelect({
  name,
  label,
  anyLabel,
  options,
  defaultValue,
  className,
}: FilterSelectProps) {
  return (
    <div className={className}>
      <label htmlFor={name} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        <select
          id={name}
          name={name}
          defaultValue={defaultValue}
          className={`${controlClass} appearance-none pr-7`}
        >
          <option value="">{anyLabel}</option>
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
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
