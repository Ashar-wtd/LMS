"use client";

import { useMemo, useState } from "react";
import { LearnerFiltersBar } from "@/components/trainer/learner-dashboard/learner-filters";
import { LearnerTable } from "@/components/trainer/learner-dashboard/learner-table";
import {
  EMPTY_LEARNER_FILTERS,
  filterLearners,
  sortLearners,
} from "@/lib/learner-dashboard";
import type { CohortOption } from "@/types/cohort";
import type {
  LearnerProgress,
  LearnerSort,
  LearnerSortKey,
} from "@/types/learner-dashboard";

interface LearnerDashboardProps {
  learners: LearnerProgress[];
  cohorts: CohortOption[];
}

/** Filter bar plus the learner progress table. Filtering and sorting run in the browser. */
export function LearnerDashboard({ learners, cohorts }: LearnerDashboardProps) {
  const [filters, setFilters] = useState(EMPTY_LEARNER_FILTERS);
  const [sort, setSort] = useState<LearnerSort | null>(null);

  const visibleLearners = useMemo(
    () => sortLearners(filterLearners(learners, filters), sort),
    [learners, filters, sort],
  );

  /** First click sorts descending, the next click on the same column flips it. */
  function handleSortChange(key: LearnerSortKey) {
    setSort((current) => ({
      key,
      direction:
        current?.key === key && current.direction === "desc" ? "asc" : "desc",
    }));
  }

  return (
    <div className="space-y-5">
      <LearnerFiltersBar
        cohorts={cohorts}
        filters={filters}
        onChange={setFilters}
      />
      <LearnerTable
        learners={visibleLearners}
        sort={sort}
        onSortChange={handleSortChange}
      />
    </div>
  );
}
