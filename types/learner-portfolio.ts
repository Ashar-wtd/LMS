import type { DateRange, TaskDueCounts } from "@/types/trainer-dashboard";

/** One qualification or standard the learner is working towards. Dates are "YYYY-MM-DD". */
export interface LearningAim {
  id: string;
  name: string;
  /** Percentages from 0 to 100. */
  currentProgressPercent: number;
  targetProgressPercent: number;
  trainerName: string;
  /** The values below are `null` when they have not been set. */
  status: string | null;
  awardRegistrationNumber: string | null;
  startDate: string;
  plannedEndDate: string;
  iqaName: string | null;
}

/** A document attached to the learner's profile, such as a CV. */
export interface ProfileDocument {
  name: string;
  url: string;
}

/** What the "Profile" pop-up shows. A value is `null` when it was not provided. */
export interface LearnerProfile {
  placeOfStudyOrWork: string | null;
  studyOrWorkAddress: string | null;
  contactTelephone: string | null;
  contactEmail: string | null;
  /** CV and other documents. */
  documents: ProfileDocument[];
}

/** Everything the learner portfolio page shows. */
export interface LearnerPortfolio {
  learnerId: string;
  learnerName: string;
  cohort: { id: string; name: string };
  /** Percentage of the programme completed, from 0 to 100. */
  progressPercent: number;
  /** Range selected on the calendar when the page loads. */
  calendarRange: DateRange | null;
  tasksDue: TaskDueCounts;
  planOfActivity: { pending: number; total: number };
  offTheJob: {
    completedHours: number;
    totalHours: number;
    statusPercent: number;
  };
  /** Date of the next progress review, or `null` when none is set. */
  nextProgressReviewDate: string | null;
  workplace: { id: string; name: string };
  mentorName: string;
  /** `null` when not recorded. */
  phoneNumber: string | null;
  email: string | null;
  learningAims: LearningAim[];
  profile: LearnerProfile;
  /** Shown to the learner beside the tabs of their dashboard. */
  primaryTrainer: { name: string; isOnline: boolean; avatarUrl?: string };
  /** How the learner reaches the safeguarding team. */
  safeguarding: { email: string; phone: string };
  /** Counts shown beside the links under "Information & Options". */
  counts: {
    plansOfActivity: number;
    unitSummaries: number;
    learningActivities: number;
    progressReviews: number;
    cancellations: number;
    witnesses: number;
  };
}
