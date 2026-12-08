/** Types for a learner's Learning Support Form. Dates are "YYYY-MM-DD". */

/** How often the support plan is reviewed. */
export type ReviewFrequency = "monthly" | "three-monthly";

/**
 * Which of the two statements the tutor confirms: that Learning Support
 * Funding is to be claimed, or that it is not.
 */
export type TutorConfirmation = "claim-funding" | "no-funding";

/** One line of the Activity Tracker. */
export interface SupportEntry {
  id: string;
  dateOfSupport: string;
  /** "Review on progress and Additional Support". */
  review: string;
  isClaimedThisMonth: boolean;
  /** "" until a status is chosen. */
  learningAimStatus: string;
}

/** Everything on the form. `null` means "not chosen yet". */
export interface LearningSupportForm {
  reviewFrequency: ReviewFrequency | null;
  planChanges: string;
  entries: SupportEntry[];
  reasonForStopping: string;
  tutorConfirmation: TutorConfirmation | null;
  /** Ticked by the learner, so the trainer can only read it. */
  isConfirmedByLearner: boolean;
}

/** The saved form, with the choices for its dropdown. */
export interface LearningSupportData {
  form: LearningSupportForm;
  learningAimStatuses: string[];
  /** Date a new tracker entry starts on. */
  newEntryDate: string;
}
