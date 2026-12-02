/**
 * Row types for the trainer reports.
 * Dates are ISO strings: "YYYY-MM-DD", or "YYYY-MM-DDTHH:mm:ss" where a time is shown.
 */

export interface ReportOption {
  id: string;
  name: string;
}

/** Choices shared by the report criteria dropdowns. */
export interface ReportFilterOptions {
  reportGroups: ReportOption[];
  cohorts: ReportOption[];
  workplaces: ReportOption[];
  tutors: ReportOption[];
}

/** Fields the shared criteria can filter on. `null` means "not set". */
export interface ReportRecordBase {
  id: string;
  learnerId: string;
  learnerName: string;
  tutorId: string;
  tutorName: string;
  reportGroupId: string | null;
  cohortId: string | null;
  workplaceId: string | null;
}

export interface LearnerLoginRecord {
  learnerId: string;
  learnerName: string;
  lastLoggedInAt: string;
}

export interface ProgressReviewRecord extends ReportRecordBase {
  /** Unique Learner Number. `null` when it has not been recorded. */
  uln: string | null;
  scheduledReviewDate: string;
  /** The dates below are `null` until that step has happened. */
  actualReviewDate: string | null;
  tutorSignedDate: string | null;
  learnerSignedDate: string | null;
  employerSignedDate: string | null;
  isLearnerArchived: boolean;
}

export type TargetStatus = "behind" | "on-target" | "ahead";

/** Used by "Learners Due to Complete" and "Learners on Target". */
export interface LearnerTargetRecord extends ReportRecordBase {
  cohortName: string;
  workplaceName: string;
  plannedEndDate: string;
  /** Percentages from 0 to 100. */
  progressPercent: number;
  targetPercent: number;
  actualProgressPercent: number;
  expectedProgressPercent: number;
  /** Negative when the learner is behind target. */
  targetDeviation: number;
  targetStatus: TargetStatus;
}

export type VisitType = "remote" | "face-to-face";

/** Used by "Completed visit" and "Planned visit". */
export interface LearnerVisitRecord extends ReportRecordBase {
  visitType: VisitType;
  date: string;
  location: string;
  /** `null` when no expected progress is recorded for the visit. */
  expectedProgressPercent: number | null;
  isCancelled: boolean;
}

export interface IqaActionRecord {
  id: string;
  description: string;
  timesUsed: number;
  /** Date the count was last added to, used by the date criteria. */
  lastUsedOn: string;
}

export interface OffTheJobTargetRecord extends ReportRecordBase {
  className: string;
  placementName: string;
  targetOtjHours: number;
  plannedOtjHours: number;
  actualOtjHours: number;
  expectedOtjHoursToDate: number;
  deviation: number;
  targetDeviation: number;
  targetStatus: TargetStatus;
}

export type OtjInactivityStatus =
  | "over-4-weeks"
  | "3-to-4-weeks"
  | "2-to-3-weeks"
  | "1-to-2-weeks"
  | "learning-break";

export interface OffTheJobInactivityRecord extends ReportRecordBase {
  uln: string | null;
  mainLearningAim: string;
  learnerStatus: string;
  progressPercent: number;
  lastLearningActivityAt: string;
  lastLearningActivityPlanAt: string;
  lastCompletedProgressReviewAt: string;
  lastOtjActivityAt: string;
  daysSinceOtjActivity: number;
  isOnBreakInLearning: boolean;
  inactivityStatus: OtjInactivityStatus;
}
