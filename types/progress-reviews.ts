import type { VisitType } from "@/types/reports";
import type { PlanSignatory } from "@/types/visits";

/** Types for a learner's progress reviews. Dates are "YYYY-MM-DD". */

/** How far a review has got. Each one has a colour in the list's key. */
export type ProgressReviewStatus =
  | "scheduled"
  | "started"
  | "signed-by-tutor"
  | "signed-by-learner"
  | "signed-by-employer";

/** One row of the "List of progress reviews". */
export interface ProgressReview {
  id: string;
  reviewType: string;
  scheduledDate: string;
  /** `null` until the review has been started. */
  actualDate: string | null;
  status: ProgressReviewStatus;
  overallProgressPercent: number;
  unitProgressPercent: number;
}

/** The "Schedule" form. `startDate` is "" until a date is picked. */
export interface ReviewSchedule {
  visitType: VisitType;
  location: string;
  startDate: string;
  reviewType: string;
  tutorId: string;
}

/** The "Plan All Review" dialog: a run of reviews at a regular gap. */
export interface ReviewPlan {
  startDate: string;
  planTo: string;
  everyWeeks: number;
  visitType: string;
  instructions: string;
  files: File[];
}

export interface ProgressReviewOptions {
  reviewTypes: string[];
  tutors: { id: string; name: string }[];
  /** Gaps between planned reviews, in weeks. */
  frequenciesInWeeks: number[];
  planVisitTypes: string[];
  learnerStatuses: string[];
}

/** One row of "Unit Progression between progress reviews". */
export interface UnitProgression {
  id: string;
  name: string;
  progressPercent: number;
  plannedEndDate: string;
  /** Change since the last review, in percent. `null` when there is nothing to compare with. */
  changePercent: number | null;
}

/** Everything shown on the "Start Progress Review" page. */
export interface ProgressReviewDetail {
  id: string;
  reviewType: string;
  actualDate: string;
  /** ISO date and time, "YYYY-MM-DDTHH:mm". */
  scheduledAt: string;
  lastReviewDate: string | null;
  /** Learning support funding. `null` when it is not specified. */
  lsf: string | null;
  learnerStatus: string;
  units: UnitProgression[];
  overallProgressPercent: number;
  overallChangePercent: number | null;
  /** Names of what was finished since the last review. */
  completedActivities: string[];
  signedOffUnits: string[];
  signatories: PlanSignatory[];
}
