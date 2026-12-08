import type { FormSignature } from "@/types/learner-forms";
import type { VisitType } from "@/types/reports";
import type { PlanTask, PlanVisit, TemplateResource } from "@/types/templates";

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

/** A learning activity set on a plan, as the list of plans names it. */
export interface PlanRelatedTask {
  /** Reference of the learning activity, e.g. "FSE1". */
  activityRef: string;
  /** Role of whoever starts it, e.g. "Trainer". */
  startBy: string;
}

/** One row of the list of a learner's plans. */
export interface PlanSummary {
  id: string;
  title: string;
  relatedTasks: PlanRelatedTask[];
  date: string;
  /** `null` when no next visit is planned. */
  nextVisitDate: string | null;
  futurePlannedTaskCount: number;
  /** Role of whoever locked the plan, or `null` when it is not locked. */
  lockedBy: string | null;
}

/** A message under "Feedback & Comments" on a plan. */
export interface PlanComment {
  id: string;
  fromName: string;
  fromRole: string;
  toName: string;
  toRole: string;
  /** ISO date and time, "YYYY-MM-DDTHH:mm". */
  sentAt: string;
  isRead: boolean;
  text: string;
  /** Names of the files sent with the message, when there are any. */
  attachmentNames?: string[];
}

/** A task on a saved plan, with the learning activity it created. */
export interface SavedPlanTask extends PlanTask {
  activityRef: string;
}

/** A saved plan, as shown read-only once it has been signed. */
export interface LearnerPlan {
  id: string;
  visit: PlanVisit;
  tasks: SavedPlanTask[];
  attachments: TemplateResource[];
  comments: PlanComment[];
  /** "" when no issues were recorded. */
  issues: string;
  signatories: PlanSignatory[];
}
