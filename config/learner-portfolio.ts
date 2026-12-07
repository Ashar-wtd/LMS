import type { LearnerPortfolio } from "@/types/learner-portfolio";

export const LEARNERS_BASE_PATH = "/trainer/learners";

/** Address of a learner's portfolio, or of a page inside it. */
export function getLearnerPath(learnerId: string, page = ""): string {
  const base = `${LEARNERS_BASE_PATH}/${encodeURIComponent(learnerId)}`;
  return page ? `${base}/${page}` : base;
}

/** Address of the page that starts a new Plan Of Activity/action for a learner. */
export function getNewPlanPath(learnerId: string): string {
  return getLearnerPath(learnerId, "visits/plan/new");
}

/** Address of a learner's progress reviews, or of one review. */
export function getProgressReviewPath(
  learnerId: string,
  reviewId = "",
): string {
  const page = "progress-reviews";
  return getLearnerPath(
    learnerId,
    reviewId ? `${page}/${encodeURIComponent(reviewId)}` : page,
  );
}

/** Address of a learner's witnesses, of one witness, or of the "new" form. */
export function getWitnessPath(learnerId: string, page = ""): string {
  return getLearnerPath(
    learnerId,
    page ? `witnesses/${encodeURIComponent(page)}` : "witnesses",
  );
}

/** The three pages of the "Learning Aim" area, in the order their buttons appear. */
export const LEARNING_AIM_PAGES = {
  aims: { label: "Learning Aims", page: "learning-aim" },
  selection: { label: "Unit Selection", page: "learning-aim/unit-selection" },
  units: { label: "Units", page: "learning-aim/units" },
} as const;

export type LearningAimPage = keyof typeof LEARNING_AIM_PAGES;

/** Address of one of the "Learning Aim" pages. */
export function getLearningAimPath(
  learnerId: string,
  page: LearningAimPage,
): string {
  return getLearnerPath(learnerId, LEARNING_AIM_PAGES[page].page);
}

/** Address of the page that shows a unit's outcomes and criteria. */
export function getLearnerUnitPath(learnerId: string, unitId: string): string {
  return getLearnerPath(
    learnerId,
    `learning-aim/units/${encodeURIComponent(unitId)}`,
  );
}

/** Address of a learner's scorecards, or of one scorecard. */
export function getScorecardPath(learnerId: string, scorecardId = ""): string {
  return getLearnerPath(
    learnerId,
    scorecardId
      ? `scorecards/${encodeURIComponent(scorecardId)}`
      : "scorecards",
  );
}

export interface PortfolioLink {
  label: string;
  href: string;
}

/**
 * Tabs across the top of the portfolio. "Activity" is the portfolio page itself.
 * TODO: "Forms" is not designed yet, so its page does not exist.
 */
export function getPortfolioTabs(learnerId: string): PortfolioLink[] {
  return [
    { label: "Activity", href: getLearnerPath(learnerId) },
    { label: "Manage", href: getLearnerPath(learnerId, "manage") },
    { label: "Progress", href: getLearnerPath(learnerId, "progress") },
    { label: "Forms", href: getLearnerPath(learnerId, "forms") },
  ];
}

/** The portfolio tabs that have a page. Each has its own row of shortcut buttons. */
export type PortfolioTab = "Activity" | "Manage" | "Progress";

export type ShortcutIcon =
  | "activity"
  | "evidence"
  | "timesheet"
  | "visit"
  | "message"
  | "task"
  | "download"
  | "witness"
  | "aim"
  | "showcase"
  | "gap"
  | "journey"
  | "scorecard"
  | "progress";

export interface PortfolioShortcut extends PortfolioLink {
  icon: ShortcutIcon;
}

/** Shortcut buttons under a portfolio tab. The learner's progress is part of one label. */
export function getShortcuts(
  learnerId: string,
  tab: PortfolioTab,
  progressPercent: number,
): PortfolioShortcut[] {
  const shortcut = (
    label: string,
    icon: ShortcutIcon,
    page: string,
  ): PortfolioShortcut => ({
    label,
    icon,
    href: getLearnerPath(learnerId, page),
  });

  if (tab === "Manage") {
    return [
      shortcut("Download Portfolio", "download", "download-portfolio"),
      shortcut("Expert / Witnesses", "witness", "witnesses"),
      shortcut("Learning Aim", "aim", "learning-aim"),
      // TODO: this page is not designed yet.
      shortcut("Portfolio Showcase", "showcase", "showcase"),
    ];
  }
  if (tab === "Progress") {
    return [
      shortcut("Gap Analysis", "gap", "gap-analysis"),
      shortcut("Learning Journey", "journey", "learning-journey"),
      shortcut("Scorecard", "scorecard", "scorecards"),
      // TODO: this page is not designed yet.
      shortcut(`Progress (${progressPercent}%)`, "progress", "progress-detail"),
    ];
  }
  return [
    shortcut("Activity", "activity", "activity"),
    shortcut("Learning Activity Evidence", "evidence", "learning-activities"),
    shortcut("Timesheet", "timesheet", "timesheet"),
    shortcut("Visit", "visit", "visits"),
    shortcut("Message", "message", "messages"),
    shortcut("Task", "task", "tasks"),
  ];
}

/** Links listed under "Information & Options", with their counts. */
export function getInformationLinks(
  portfolio: LearnerPortfolio,
): PortfolioLink[] {
  const { learnerId, learnerName, counts } = portfolio;
  const link = (label: string, page: string): PortfolioLink => ({
    label,
    href: getLearnerPath(learnerId, page),
  });

  return [
    link(`${learnerName}'s Profile`, "profile"),
    link(
      `Plan Of Activity/action (${counts.plansOfActivity})`,
      "plan-of-activity",
    ),
    link(`Unit Summaries (${counts.unitSummaries})`, "unit-summaries"),
    link(
      `Learning Activities (${counts.learningActivities})`,
      "learning-activities",
    ),
    link(`Progress Reviews (${counts.progressReviews})`, "progress-reviews"),
    link(`Cancellations (${counts.cancellations})`, "cancellations"),
    link(`Expert Witnesses & Witnesses (${counts.witnesses})`, "witnesses"),
  ];
}
