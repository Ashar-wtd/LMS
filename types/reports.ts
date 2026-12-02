/** Date range chosen under "Select Report Criteria". Empty strings mean "any date". */
export interface ReportDateRange {
  /** ISO dates, "YYYY-MM-DD". */
  dateFrom: string;
  dateTo: string;
}

export interface LearnerLoginRecord {
  learnerId: string;
  learnerName: string;
  /** ISO date and time, "YYYY-MM-DDTHH:mm:ss". */
  lastLoggedInAt: string;
}

/** One row of the Progress Reviews Due report. Dates are ISO strings, "YYYY-MM-DD". */
export interface ProgressReviewRecord {
  id: string;
  learnerId: string;
  learnerName: string;
  tutorId: string;
  tutorName: string;
  /** Unique Learner Number. `null` when it has not been recorded. */
  uln: string | null;
  scheduledReviewDate: string;
  /** The dates below are `null` until that step has happened. */
  actualReviewDate: string | null;
  tutorSignedDate: string | null;
  learnerSignedDate: string | null;
  employerSignedDate: string | null;
  reportGroupId: string | null;
  cohortId: string | null;
  workplaceId: string | null;
  isLearnerArchived: boolean;
}

/** Criteria for the Progress Reviews Due report. An empty string means "any". */
export interface ProgressReviewFilters {
  reportGroupId: string;
  cohortId: string;
  workplaceId: string;
  tutorId: string;
  /** Archived learners are left out unless this is true. */
  showArchived: boolean;
}

export interface ReportOption {
  id: string;
  name: string;
}

/** Choices offered by the Progress Reviews Due criteria dropdowns. */
export interface ProgressReviewFilterOptions {
  reportGroups: ReportOption[];
  cohorts: ReportOption[];
  workplaces: ReportOption[];
  tutors: ReportOption[];
}
