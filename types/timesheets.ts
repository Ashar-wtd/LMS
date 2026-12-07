/** Types for a learner's timesheet. */

/** One piece of time recorded on the timesheet. */
export interface TimesheetEntry {
  id: string;
  /** Who spent the time, and who wrote it down. */
  spentBy: string;
  recordedBy: string;
  category: string;
  description: string;
  /** ISO date and time the work began, "YYYY-MM-DDTHH:mm". */
  startsAt: string;
  durationMinutes: number;
  isOffTheJob: boolean;
}

/** What the "Create Timesheet Entry" dialog collects. `id` is "" for a new entry. */
export interface TimesheetEntryDraft {
  id: string;
  description: string;
  category: string;
  spentBy: string;
  /** "YYYY-MM-DD" and "HH:mm". */
  startDate: string;
  startTime: string;
  /** Kept as typed, so the box can be empty while it is being filled in. */
  durationMinutes: string;
  isOffTheJob: boolean;
}

/**
 * Off-the-job training figures for the learner's programme.
 * `null` means the figure has not been set.
 */
export interface OffTheJobPlan {
  plannedHours: number | null;
  durationWeeks: number | null;
  contractualHoursPerWeek: number | null;
  /** Worked out by the server from the programme's dates and funding rules. */
  expectedToDateHours: number | null;
  minimumHours: number | null;
}

/** The three figures the trainer types in when "Edit" is pressed. */
export type EditableOffTheJobPlan = Pick<
  OffTheJobPlan,
  "plannedHours" | "durationWeeks" | "contractualHoursPerWeek"
>;

/** A category's line in the "Timesheets" totals table. */
export interface CategoryTotal {
  category: string;
  offTheJobMinutes: number;
  totalMinutes: number;
}

/** A start and end date, "YYYY-MM-DD". "" leaves that side open. */
export interface TimesheetDateRange {
  dateFrom: string;
  dateTo: string;
}

/** Everything the Timesheets page needs for one learner. */
export interface LearnerTimesheet {
  offTheJob: OffTheJobPlan;
  entries: TimesheetEntry[];
  categories: string[];
  /** People whose time can be recorded: the learner and their trainers. */
  people: string[];
  /** Name of the signed-in user, who records any new entry. */
  recorderName: string;
  /** Date and time a new entry starts on. */
  newEntryStartsAt: string;
}
