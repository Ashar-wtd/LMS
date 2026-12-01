/** One row of the Learner Dashboard table. Dates are ISO strings, "YYYY-MM-DD". */
export interface LearnerProgress {
  id: string;
  name: string;
  /** Short programme name shown under the learner's name. */
  programme: string;
  learningAim: string;
  cohortId: string | null;
  /** Percentages from 0 to 100. */
  progressPercent: number;
  targetPercent: number;
  plannedEndDate: string;
  /** Negative when the learner is behind target. */
  targetDeviationPercent: number;
  /** `null` when no review is scheduled. */
  nextProgressReviewDate: string | null;
  /** True when the review date has passed. */
  isProgressReviewOverdue: boolean;
  unitsSignedOff: number;
  unitsTotal: number;
  taskCount: number;
  /** True when the signed-in trainer is this learner's trainer. */
  isAssignedToMe: boolean;
  isArchived: boolean;
}

export interface LearnerFilters {
  cohortId: string;
  /** Keeps learners whose planned end date is on or before this date. */
  plannedEndBy: string;
  search: string;
  myLearnersOnly: boolean;
  showArchived: boolean;
}

export type LearnerSortKey =
  | "progressPercent"
  | "plannedEndDate"
  | "targetDeviationPercent"
  | "nextProgressReviewDate";

export interface LearnerSort {
  key: LearnerSortKey;
  direction: "asc" | "desc";
}
