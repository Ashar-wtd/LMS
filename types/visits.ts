import type { FormSignature } from "@/types/learner-forms";
import type { VisitType } from "@/types/reports";

/** Types for a learner's visits and the plan written at a visit. Dates are "YYYY-MM-DD", times "HH:mm". */

/** One row of the Schedules table. */
export interface ScheduledVisit {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  visitType: VisitType;
  location: string;
  /** Names of what was planned for the visit, e.g. "Progress Review". */
  plannedActivities: string[];
  actualActivities: string[];
}

/** Filters on the Visits page. An empty string means "no filter". */
export interface VisitFilters {
  dateFrom: string;
  dateTo: string;
  visitType: VisitType | "";
}

/** "This Plan Of Activity/action Visit" at the top of a plan. */
export interface PlanVisitDetails {
  visitType: VisitType;
  location: string;
  title: string;
  learnerStatus: string;
  outcome: string;
  date: string;
}

/** "Set Next Planned Visit". Dates and times are "" until they are picked. */
export interface NextVisitDetails {
  isPlanned: boolean;
  visitType: VisitType;
  location: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
}

/** The two tabs of the "Add task" dialog. */
export type PlanTaskKind = "activity" | "learning-activity";

export type ActivityType = "on-the-job" | "off-the-job";

/** A task on a plan. `id` is "" until the task has been added to the plan. */
export interface PlanTaskDraft {
  id: string;
  kind: PlanTaskKind;
  /** Learning activity method. Only used by learning activity tasks. */
  method: string;
  startBy: string;
  startDate: string;
  dueDate: string;
  activityType: ActivityType;
  instructions: string;
  files: File[];
  /** Ids of the criteria, units or outcomes the task is mapped to. */
  outcomeIds: string[];
  outcomeEvidence: string;
}

/** One of the four signature boxes on a plan. */
export interface PlanSignatory extends FormSignature {
  id: string;
  isSigned: boolean;
  /** True for the box the signed-in user ticks themselves. */
  canSign: boolean;
}

/** Choices for the dropdowns on a plan. */
export interface PlanFormOptions {
  learnerStatuses: string[];
  outcomes: string[];
  startByOptions: string[];
  methods: string[];
}

/** Starting values for a new plan. */
export interface NewPlanDefaults {
  visit: PlanVisitDetails;
  nextVisit: NextVisitDetails;
  /** Start and due date a new task begins with. */
  taskDate: string;
  signatories: PlanSignatory[];
}
