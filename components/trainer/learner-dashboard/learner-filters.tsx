"use client";

import { useRef, useState, type FormEvent } from "react";
import { ChevronDown, Funnel, Search } from "lucide-react";
import { useFocusShortcut } from "@/hooks/use-focus-shortcut";
import type { CohortOption } from "@/types/cohort";
import type { LearnerFilters } from "@/types/learner-dashboard";

/** The filters that only take effect when "Apply Filter" is pressed. */
type DraftFilters = Pick<
  LearnerFilters,
  "cohortId" | "plannedEndBy" | "search"
>;

interface LearnerFiltersBarProps {
  cohorts: CohortOption[];
  filters: LearnerFilters;
  onChange: (filters: LearnerFilters) => void;
}

const fieldClass =
  "h-8 rounded-md border border-neutral-200 bg-white text-xs text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-900";

export function LearnerFiltersBar({
  cohorts,
  filters,
  onChange,
}: LearnerFiltersBarProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState<DraftFilters>({
    cohortId: filters.cohortId,
    plannedEndBy: filters.plannedEndBy,
    search: filters.search,
  });

  useFocusShortcut(searchRef, "/");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onChange({ ...filters, ...draft });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <div className="flex items-center gap-2">
          <label htmlFor="learner-cohort" className="text-xs text-neutral-900">
            Cohort:
          </label>
          <div className="relative">
            <select
              id="learner-cohort"
              value={draft.cohortId}
              onChange={(event) =>
                setDraft({ ...draft, cohortId: event.target.value })
              }
              className={`${fieldClass} appearance-none pl-2.5 pr-7`}
            >
              <option value="">Any cohort</option>
              {cohorts.map((cohort) => (
                <option key={cohort.id} value={cohort.id}>
                  {cohort.name}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-neutral-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="learner-date" className="text-xs text-neutral-900">
            Date:
          </label>
          <input
            id="learner-date"
            type="date"
            value={draft.plannedEndBy}
            onChange={(event) =>
              setDraft({ ...draft, plannedEndBy: event.target.value })
            }
            className={`${fieldClass} px-2.5`}
          />
        </div>

        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400"
          />
          <input
            ref={searchRef}
            type="search"
            aria-label="Search learners"
            placeholder="Search"
            value={draft.search}
            onChange={(event) =>
              setDraft({ ...draft, search: event.target.value })
            }
            className={`${fieldClass} w-48 pl-8 pr-9`}
          />
          <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 font-sans text-[10px] text-neutral-400">
            ⌘/
          </kbd>
        </div>

        <button
          type="submit"
          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          Apply Filter
          <Funnel className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* The checkboxes take effect straight away. */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-900">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={filters.myLearnersOnly}
            onChange={(event) =>
              onChange({ ...filters, myLearnersOnly: event.target.checked })
            }
            className="size-4 accent-neutral-900"
          />
          Show my learners only
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={filters.showArchived}
            onChange={(event) =>
              onChange({ ...filters, showArchived: event.target.checked })
            }
            className="size-4 accent-neutral-900"
          />
          Show Archived learners
        </label>
      </div>
    </form>
  );
}
