import { ArrowRight, ChevronsUpDown, Search } from "lucide-react";
import type { CohortOption } from "@/types/cohort";

interface LearnerActivityFormProps {
  cohorts: CohortOption[];
  /** Page that receives `cohort` and `learner` as query parameters. */
  action: string;
  /** Cohort and learner shown when the form first renders. */
  defaultCohortId?: string;
  defaultLearner?: string;
}

const fieldClass =
  "h-10 w-full rounded-lg bg-neutral-100 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-neutral-900";

export function LearnerActivityForm({
  cohorts,
  action,
  defaultCohortId = "",
  defaultLearner = "",
}: LearnerActivityFormProps) {
  return (
    <form
      action={action}
      method="get"
      className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6"
    >
      <div className="flex items-center gap-3">
        <label
          htmlFor="cohort"
          className="text-sm font-medium text-neutral-900"
        >
          Cohort:
        </label>
        <div className="relative w-full md:w-52">
          <select
            id="cohort"
            name="cohort"
            defaultValue={defaultCohortId}
            className={`${fieldClass} appearance-none pl-4 pr-9`}
          >
            <option value="">Any cohort</option>
            {cohorts.map((cohort) => (
              <option key={cohort.id} value={cohort.id}>
                {cohort.name}
              </option>
            ))}
          </select>
          <ChevronsUpDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <label
          htmlFor="learner"
          className="text-sm font-medium text-neutral-900"
        >
          Learner:
        </label>
        <div className="relative w-full md:w-60">
          <input
            id="learner"
            name="learner"
            type="search"
            defaultValue={defaultLearner}
            placeholder="Search a learner"
            className={`${fieldClass} pl-4 pr-9`}
          />
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500"
          />
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        View Portfolio
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}
