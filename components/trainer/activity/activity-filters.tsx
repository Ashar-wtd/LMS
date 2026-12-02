import type { ActivityFilters } from "@/types/activity";

interface ActivityFiltersFormProps {
  /** `id` of the form, so the paging controls in the title bar can belong to it. */
  id: string;
  /** The range currently applied, shown as the starting values. */
  filters: ActivityFilters;
}

const labelClass = "text-xs text-neutral-900";
const inputClass =
  "h-8 rounded-md border border-neutral-200 bg-white px-2.5 text-xs text-neutral-900 outline-none focus:border-neutral-900";

/** Date range for the activity log. A plain GET form: "Submit" puts the dates in the URL. */
export function ActivityFiltersForm({ id, filters }: ActivityFiltersFormProps) {
  return (
    <form
      id={id}
      method="get"
      className="flex flex-wrap items-center gap-x-4 gap-y-3"
    >
      <div className="flex items-center gap-2">
        <label htmlFor={`${id}-dateFrom`} className={labelClass}>
          Date From:
        </label>
        <input
          id={`${id}-dateFrom`}
          name="dateFrom"
          type="date"
          defaultValue={filters.dateFrom}
          className={inputClass}
        />
      </div>
      <div className="flex items-center gap-2">
        <label htmlFor={`${id}-dateTo`} className={labelClass}>
          Date To:
        </label>
        <input
          id={`${id}-dateTo`}
          name="dateTo"
          type="date"
          defaultValue={filters.dateTo}
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        className="inline-flex h-8 items-center rounded-md bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        Submit
      </button>
    </form>
  );
}
