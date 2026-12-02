import type {
  LearnerLoginRecord,
  ProgressReviewFilterOptions,
  ProgressReviewFilters,
  ProgressReviewRecord,
  ReportDateRange,
} from "@/types/reports";

/** Sample record copied from the design. */
const SAMPLE_RECORDS: LearnerLoginRecord[] = [
  {
    learnerId: "1",
    learnerName: "Mr Rakker Joe",
    lastLoggedInAt: "2025-06-24T14:53:19",
  },
];

/**
 * Learners whose last login falls inside the date range.
 * TODO: replace with a call to the reports API.
 */
export async function getLearnersLastLoggedIn(
  range: ReportDateRange,
): Promise<LearnerLoginRecord[]> {
  return SAMPLE_RECORDS.filter((record) => {
    const loggedInOn = record.lastLoggedInAt.slice(0, 10);

    // ISO dates sort alphabetically, so plain comparison works.
    if (range.dateFrom && loggedInOn < range.dateFrom) return false;
    if (range.dateTo && loggedInOn > range.dateTo) return false;
    return true;
  });
}

/** Sample rows copied from the design. */
const SAMPLE_PROGRESS_REVIEWS: ProgressReviewRecord[] = ["1", "2", "3"].map(
  (id) => ({
    id,
    learnerId: "1",
    learnerName: "Mr Rakker Joe",
    tutorId: "1",
    tutorName: "Mr Rakker Joe",
    uln: null,
    scheduledReviewDate: "2025-02-27",
    actualReviewDate: "2025-06-19",
    tutorSignedDate: "2025-06-19",
    learnerSignedDate: "2025-06-19",
    employerSignedDate: "2025-06-24",
    reportGroupId: null,
    cohortId: null,
    workplaceId: null,
    isLearnerArchived: false,
  }),
);

/**
 * Progress reviews that match the criteria.
 * TODO: replace with a call to the reports API.
 */
export async function getProgressReviewsDue(
  filters: ProgressReviewFilters,
): Promise<ProgressReviewRecord[]> {
  return SAMPLE_PROGRESS_REVIEWS.filter(
    (review) =>
      (filters.showArchived || !review.isLearnerArchived) &&
      (!filters.reportGroupId ||
        review.reportGroupId === filters.reportGroupId) &&
      (!filters.cohortId || review.cohortId === filters.cohortId) &&
      (!filters.workplaceId || review.workplaceId === filters.workplaceId) &&
      (!filters.tutorId || review.tutorId === filters.tutorId),
  );
}

/** TODO: load the report groups, cohorts, workplaces and tutors from the API. */
export async function getProgressReviewFilterOptions(): Promise<ProgressReviewFilterOptions> {
  return {
    reportGroups: [],
    cohorts: [],
    workplaces: [],
    tutors: [{ id: "1", name: "Mr Rakker Joe" }],
  };
}
