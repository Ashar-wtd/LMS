import type { LearnerJournals } from "@/types/journals";
import type {
  CriteriaNode,
  Criterion,
  TemplateResource,
} from "@/types/templates";
import type { PlanComment, PlanSignatory } from "@/types/visits";

/** Types for a learner's learning activities. Dates are "YYYY-MM-DD", times "HH:mm". */

/** One row of the Learning Activities list. */
export interface LearningActivitySummary {
  id: string;
  title: string;
  /** Short reference, e.g. "AS1". */
  ref: string;
  date: string;
  /** Learning activity method, e.g. "Assignment". */
  method: string;
  trainerMinutes: number;
  learnerMinutes: number;
  /** The plan the activity was set on, or `null` when it has none. */
  planId: string | null;
  /** Role of whoever has to act next, e.g. "Learner". `null` once the activity is completed. */
  actionRequiredBy: string | null;
}

/** A Plan Of Activity/action that a learning activity belongs to. */
export interface RelatedPlan {
  id: string;
  date: string;
}

/** Someone an activity or a plan can be unlocked to. */
export interface UnlockRecipient {
  id: string;
  name: string;
  role: string;
}

/** Who a locked activity or plan can be unlocked to. */
export interface UnlockOptions {
  defaultTutorName: string;
  recipients: UnlockRecipient[];
}

/** Everything the Learning Activities page shows. */
export interface LearningActivityList {
  activities: LearningActivitySummary[];
  plans: RelatedPlan[];
  unlock: UnlockOptions;
}

/** The "Timesheet" section of a learning activity. "" means "not set". */
export interface ActivityTimesheet {
  startDate: string;
  startTime: string;
  /** Whole minutes, kept as typed. */
  trainerMinutes: string;
  learnerMinutes: string;
  isOffTheJob: boolean;
}

/** How the evidence of an activity is recorded against its criteria. */
export type EvidenceRecording = "holistic" | "separate";

/** The "Visit" section of an activity the learner started. */
export interface ActivityVisit {
  visitType: string;
  /** Whole minutes, kept as typed. "" means "not set". */
  travelMinutes: string;
}

/**
 * What only an activity the learner started themselves has: the criteria are
 * theirs to choose, and it carries a visit and a learning journal.
 */
export interface SelfStartedActivity {
  /** `null` until the learner has chosen on the "start" form. */
  evidenceRecording: EvidenceRecording | null;
  /** Every criterion the activity could be mapped to: aims, units, outcomes, criteria. */
  criteriaTree: CriteriaNode[];
  /** Ids of the criteria chosen so far. */
  criteriaIds: string[];
  visit: ActivityVisit;
  visitTypes: string[];
  /** What the activity's learning journal can be given. */
  journalOptions: Pick<
    LearnerJournals,
    "categories" | "activities" | "criteria"
  >;
}

/** One learning activity, as shown when it is opened from a list. */
export interface LearningActivityDetail {
  /** Short reference, e.g. "FSE1". */
  ref: string;
  /**
   * Set for an activity the learner started themselves. `null` for one a
   * trainer set, whose criteria are fixed and which has a timesheet instead.
   */
  selfStarted: SelfStartedActivity | null;
  /** A completed activity is read-only, apart from sending comments. */
  isCompleted: boolean;
  /** The plan the activity was set on, or `null` when it has none. */
  planId: string | null;
  /** What the plan asked for. "" when the activity was not set on a plan. */
  plannedAssessment: string;
  resources: TemplateResource[];
  title: string;
  primaryMethod: string;
  date: string;
  secondaryMethods: string[];
  /** Methods offered as primary and secondary method. */
  methodOptions: string[];
  /** Unit the criteria belong to, for the links on the criteria. */
  unitId: string;
  /** Unit and outcome labels shown beside the criteria. */
  criteriaTags: string[];
  criteria: Criterion[];
  evidence: string;
  /** Files already saved as evidence. */
  evidenceFiles: TemplateResource[];
  comments: PlanComment[];
  timesheet: ActivityTimesheet;
  signatories: PlanSignatory[];
  /** Who comments are sent from and to. */
  trainerName: string;
  learnerName: string;
}
