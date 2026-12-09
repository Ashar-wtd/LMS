import type {
  DueBandCounts,
  LearnerDueToComplete,
  TaskDueCounts,
} from "@/types/trainer-dashboard";

/** A trainer whose work the IQA sent back, and how long they have to resubmit it. */
export interface IqaResubmission {
  id: string;
  /** The trainer's name. */
  name: string;
  /** Negative when the resubmission is overdue. */
  daysRemaining: number;
}

/** The figures on the "IQA Dashboard" section of the IQA's dashboard. */
export interface IqaDashboardData {
  resubmissions: IqaResubmission[];
  /** Percentages from 0 to 100. */
  completedVisitsProgress: number;
  plannedVisitsProgress: number;
  iqaActionsRequired: number;
  learnersDueToComplete: LearnerDueToComplete[];
  tasksDue: TaskDueCounts;
  trainerCaseloads: DueBandCounts;
  /** Units waiting to be sampled, by the same time bands as tasks. */
  unitsToSample: TaskDueCounts;
}
