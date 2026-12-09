/** Inclusive date range. Dates are ISO strings in the form "YYYY-MM-DD". */
export interface DateRange {
  start: string;
  end: string;
}

export interface LearnerDueToComplete {
  id: string;
  name: string;
  /** Negative when the learner is overdue. */
  daysRemaining: number;
}

export interface TargetBreakdown {
  behind: number;
  onTarget: number;
  ahead: number;
}

/** How many things are due, by how soon. Used by the pie charts of due work. */
export interface DueBandCounts {
  overdue: number;
  next7Days: number;
  days7To14: number;
  days14To28: number;
}

export interface TrainerDashboardData {
  /** Range selected on the calendar card when the page loads. */
  visitRange: DateRange | null;
  /** Percentages from 0 to 100. */
  completedVisitsProgress: number;
  plannedVisitsProgress: number;
  iqaActionsRequired: number;
  learnersDueToComplete: LearnerDueToComplete[];
  lastLoggedIn: {
    over30Days: number;
    days8To30: number;
    within7Days: number;
  };
  learnersOnTarget: TargetBreakdown;
  learnersOnTargetOffTheJob: TargetBreakdown;
  noOffTheJobActivity: {
    over4Weeks: number;
    weeks3To4: number;
    weeks2To3: number;
    weeks1To2: number;
    learningBreak: number;
  };
  progressReviewsDue: DueBandCounts;
  tasksDue: {
    immediately: number;
    thisWeek: number;
    nextWeek: number;
    inTwoWeeks: number;
  };
}

/** Counts shown on the "Task Due" card. */
export type TaskDueCounts = TrainerDashboardData["tasksDue"];
