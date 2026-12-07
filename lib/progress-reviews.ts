import type {
  ProgressReview,
  ProgressReviewStatus,
  ReviewPlan,
} from "@/types/progress-reviews";

const DAY_MS = 24 * 60 * 60 * 1000;

/** The most reviews "Plan All Review" will create in one go. */
export const MAX_PLANNED_REVIEWS = 52;

interface StatusStyle {
  /** Text in the key above the list. */
  legend: string;
  /** Text in the Status column. */
  label: string;
  /** Background colour of the square. */
  colorClass: string;
  /** Letter inside the square, for the signed statuses. */
  letter?: string;
}

/** How each status is shown, in the order the key lists them. */
export const REVIEW_STATUS_STYLES: Record<ProgressReviewStatus, StatusStyle> = {
  scheduled: {
    legend: "Scheduled",
    label: "Not started",
    colorClass: "bg-red-500",
  },
  started: { legend: "Started", label: "Started", colorClass: "bg-amber-400" },
  "signed-by-tutor": {
    legend: "Signed by Tutor",
    label: "Signed by Tutor",
    colorClass: "bg-green-200",
    letter: "A",
  },
  "signed-by-learner": {
    legend: "Signed by Tutor and Learner",
    label: "Signed by Tutor and Learner",
    colorClass: "bg-green-200",
    letter: "L",
  },
  "signed-by-employer": {
    legend: "Signed by Tutor, Learner and Employer",
    label: "Signed by Tutor, Learner and Employer",
    colorClass: "bg-green-200",
    letter: "E",
  },
};

/** An ISO date as a count of days, so two dates can be subtracted. */
function toDayNumber(iso: string): number {
  const [year, month, day] = iso.split("-").map(Number);
  return Date.UTC(year, month - 1, day) / DAY_MS;
}

/** An ISO date moved on by a number of days. */
export function addDays(iso: string, days: number): string {
  return new Date((toDayNumber(iso) + days) * DAY_MS)
    .toISOString()
    .slice(0, 10);
}

/**
 * Days between the scheduled and the actual date, e.g. "+112" when the review
 * happened late. "" until the review has an actual date.
 */
export function formatDifferenceDays(review: ProgressReview): string {
  if (!review.actualDate) return "";

  const days =
    toDayNumber(review.actualDate) - toDayNumber(review.scheduledDate);
  return days > 0 ? `+${days}` : String(days);
}

/** A review that has not been started yet, for a row added on this page. */
export function createScheduledReview(
  scheduledDate: string,
  reviewType: string,
): ProgressReview {
  return {
    id: crypto.randomUUID(),
    reviewType,
    scheduledDate,
    actualDate: null,
    status: "scheduled",
    overallProgressPercent: 0,
    unitProgressPercent: 0,
  };
}

/** Why the plan cannot be saved, or `null` when it is fine. */
export function getReviewPlanError(plan: ReviewPlan): string | null {
  if (!plan.startDate || !plan.planTo) {
    return "Enter a start date and a date to plan to.";
  }
  // ISO dates sort like text, so they can be compared as strings.
  if (plan.planTo < plan.startDate) {
    return "“Plan to” cannot be before the start date.";
  }
  if (getPlannedDates(plan).length > MAX_PLANNED_REVIEWS) {
    return `That would create more than ${MAX_PLANNED_REVIEWS} reviews. Choose a shorter period.`;
  }
  return null;
}

/** The date of each review in the plan: the start date, then one every few weeks. */
export function getPlannedDates(plan: ReviewPlan): string[] {
  const dates: string[] = [];
  const step = plan.everyWeeks * 7;

  // One past the limit is enough for `getReviewPlanError` to notice.
  for (
    let date = plan.startDate;
    date <= plan.planTo && dates.length <= MAX_PLANNED_REVIEWS;
    date = addDays(date, step)
  ) {
    dates.push(date);
  }
  return dates;
}
