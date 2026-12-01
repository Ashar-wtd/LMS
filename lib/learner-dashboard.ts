import type {
  LearnerFilters,
  LearnerProgress,
  LearnerSort,
} from "@/types/learner-dashboard";

export const EMPTY_LEARNER_FILTERS: LearnerFilters = {
  cohortId: "",
  plannedEndBy: "",
  search: "",
  myLearnersOnly: false,
  showArchived: false,
};

/** Learners that match every filter that is set. */
export function filterLearners(
  learners: LearnerProgress[],
  filters: LearnerFilters,
): LearnerProgress[] {
  const query = filters.search.trim().toLowerCase();

  return learners.filter((learner) => {
    if (learner.isArchived && !filters.showArchived) return false;
    if (filters.myLearnersOnly && !learner.isAssignedToMe) return false;
    if (filters.cohortId && learner.cohortId !== filters.cohortId) return false;
    // ISO dates sort alphabetically, so plain comparison works.
    if (filters.plannedEndBy && learner.plannedEndDate > filters.plannedEndBy) {
      return false;
    }
    if (!query) return true;

    return [learner.name, learner.programme, learner.learningAim].some((text) =>
      text.toLowerCase().includes(query),
    );
  });
}

/** A sorted copy of `learners`. Rows with no value for the sort key go last. */
export function sortLearners(
  learners: LearnerProgress[],
  sort: LearnerSort | null,
): LearnerProgress[] {
  if (!sort) return learners;

  const factor = sort.direction === "asc" ? 1 : -1;

  return [...learners].sort((a, b) => {
    const first = a[sort.key];
    const second = b[sort.key];

    if (first === second) return 0;
    if (first === null) return 1;
    if (second === null) return -1;
    return first < second ? -factor : factor;
  });
}
