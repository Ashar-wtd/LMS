import { getOwnFormPage, OWN_FORMS, type OwnFormId } from "@/config/forms";
import type { LearnerPortfolio } from "@/types/learner-portfolio";

export const LEARNERS_BASE_PATH = "/trainer/learners";

/** Where the learner's own portal lives. */
export const LEARNER_PORTAL_PATH = "/learner";

/**
 * Used in place of a learner id in the learner's own portal, where the
 * learner is whoever is signed in. Pass it wherever a learner id is asked
 * for: the addresses then point into the learner's portal, and the parts
 * only a trainer may use are left out (see `isOwnPortfolio`).
 * TODO: the API should read "me" as the signed-in learner.
 */
export const OWN_PORTFOLIO_ID = "me";

/** Pages that only the learner's portal has. */
export const LEARNING_JOURNALS_PATH = `${LEARNER_PORTAL_PATH}/learning-journals`;
export const OWN_EVIDENCE_PATH = `${LEARNER_PORTAL_PATH}/evidence`;
export const LEARNER_CALENDAR_PATH = `${LEARNER_PORTAL_PATH}/calendar`;
/** TODO: the form that books an appointment is not designed yet, so this 404s. */
export const NEW_APPOINTMENT_PATH = `${LEARNER_PORTAL_PATH}/visits/appointment/new`;

/** The page that lists the file types that can be uploaded as evidence. */
export const SUPPORTED_FILE_TYPES_PAGE = "supported-file-types";
export const LEARNING_SUPPORT_FORM_PAGE = "learning-support-form";

/** Address of a form's saved copies in the learner's portal, or of one copy. */
export function getOwnFormPath(formId: OwnFormId, instanceId = ""): string {
  const base = `${LEARNER_PORTAL_PATH}/${getOwnFormPage(formId)}`;
  return instanceId ? `${base}/${encodeURIComponent(instanceId)}` : base;
}

/** The page that holds a learner's evidence files and links. */
export const EVIDENCE_FILES_PAGE = "learning-activity-evidence";

/** True in the learner's own portal, false when a trainer looks at a learner. */
export function isOwnPortfolio(learnerId: string): boolean {
  return learnerId === OWN_PORTFOLIO_ID;
}

/** How the back arrow to the portfolio is read out, in either portal. */
export function getPortfolioBackLabel(learnerId: string): string {
  return isOwnPortfolio(learnerId)
    ? "Back to dashboard"
    : "Back to learner portfolio";
}

/**
 * Address of a learner's portfolio, or of a page inside it. For a trainer
 * that is under the learner's id. In the learner's own portal the portfolio
 * is the dashboard, and its pages sit straight under "/learner".
 */
export function getLearnerPath(learnerId: string, page = ""): string {
  if (isOwnPortfolio(learnerId)) {
    return `${LEARNER_PORTAL_PATH}/${page || "dashboard"}`;
  }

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

/** Address of the learner's progress page, or of one unit's details. */
export function getProgressDetailPath(learnerId: string, unitId = ""): string {
  const page = "progress-detail";
  return getLearnerPath(
    learnerId,
    unitId ? `${page}/${encodeURIComponent(unitId)}` : page,
  );
}

/** Address of a learner's learning activities, or of one activity. */
export function getLearningActivityPath(
  learnerId: string,
  activityRef = "",
): string {
  const page = "learning-activities";
  return getLearnerPath(
    learnerId,
    activityRef
      ? `${page}/${encodeURIComponent(activityRef.toLowerCase())}`
      : page,
  );
}

/** Address of one Plan Of Activity/action of a learner. */
export function getPlanPath(learnerId: string, planId: string): string {
  return getLearnerPath(
    learnerId,
    `plan-of-activity/${encodeURIComponent(planId)}`,
  );
}

/**
 * Lists that open as a pop-up on the portfolio instead of on a page of their
 * own. A pop-up is open while the address ends with "?panel=" and its value,
 * so other pages can link straight to it and Back closes it.
 */
export const PORTFOLIO_PANEL_PARAM = "panel";

export const PORTFOLIO_PANELS = {
  plans: "plans",
  unitSummaries: "unit-summaries",
  learningActivities: "learning-activities",
  progressReviews: "progress-reviews",
  cancellations: "cancellations",
  witnesses: "witnesses",
} as const;

export type PortfolioPanel = keyof typeof PORTFOLIO_PANELS;

/** The end of an address that opens a pop-up on whichever portfolio tab is showing. */
export function getPanelQuery(panel: PortfolioPanel): string {
  return `?${PORTFOLIO_PANEL_PARAM}=${PORTFOLIO_PANELS[panel]}`;
}

/** Address of the portfolio with one of its pop-ups open. */
export function getPanelPath(learnerId: string, panel: PortfolioPanel): string {
  return `${getLearnerPath(learnerId)}${getPanelQuery(panel)}`;
}

export interface PortfolioLink {
  label: string;
  href: string;
}

/** Tabs across the top of the portfolio. "Activity" is the portfolio page itself. */
export function getPortfolioTabs(learnerId: string): PortfolioLink[] {
  return [
    { label: "Activity", href: getLearnerPath(learnerId) },
    { label: "Manage", href: getLearnerPath(learnerId, "manage") },
    { label: "Progress", href: getLearnerPath(learnerId, "progress") },
    { label: "Forms", href: getLearnerPath(learnerId, "forms") },
  ];
}

/** The portfolio tabs. Each has its own row of shortcut buttons. */
export type PortfolioTab = "Activity" | "Manage" | "Progress" | "Forms";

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
  | "progress"
  | "form";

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
      shortcut("Portfolio Showcase", "showcase", "showcase"),
    ];
  }
  if (tab === "Forms") {
    const supportForm = shortcut(
      "5.Learning Support Form*",
      "form",
      LEARNING_SUPPORT_FORM_PAGE,
    );
    // A learner also fills in their own forms. A trainer has those under
    // "Forms & Templates" instead.
    return isOwnPortfolio(learnerId)
      ? [
          ...(Object.keys(OWN_FORMS) as OwnFormId[]).map((formId) =>
            shortcut(OWN_FORMS[formId].name, "form", getOwnFormPage(formId)),
          ),
          supportForm,
        ]
      : [supportForm];
  }
  if (tab === "Progress") {
    return [
      shortcut("Gap Analysis", "gap", "gap-analysis"),
      shortcut("Learning Journey", "journey", "learning-journey"),
      shortcut("Scorecard", "scorecard", "scorecards"),
      shortcut(`Progress (${progressPercent}%)`, "progress", "progress-detail"),
    ];
  }
  const shortcuts = [
    shortcut("Activity", "activity", "activity"),
    shortcut("Learning Activity Evidence", "evidence", EVIDENCE_FILES_PAGE),
    shortcut("Timesheet", "timesheet", "timesheet"),
    shortcut("Visit", "visit", "visits"),
  ];
  // In the learner's own portal, messages and tasks are in the sidebar instead.
  if (isOwnPortfolio(learnerId)) return shortcuts;

  return [
    ...shortcuts,
    shortcut("Message", "message", "messages"),
    shortcut("Task", "task", "tasks"),
  ];
}

/**
 * Links listed under "Information & Options", with their counts.
 * The learner's profile is the first row of that list, but it opens a pop-up
 * instead of a page, so it is not one of these links.
 */
export function getInformationLinks(
  portfolio: LearnerPortfolio,
): PortfolioLink[] {
  const { counts } = portfolio;
  // Every row opens a pop-up on whichever tab of the portfolio is showing.
  const popUp = (label: string, panel: PortfolioPanel): PortfolioLink => ({
    label,
    href: getPanelQuery(panel),
  });

  return [
    popUp(`Plan Of Activity/action (${counts.plansOfActivity})`, "plans"),
    popUp(`Unit Summaries (${counts.unitSummaries})`, "unitSummaries"),
    popUp(
      `Learning Activities (${counts.learningActivities})`,
      "learningActivities",
    ),
    popUp(`Progress Reviews (${counts.progressReviews})`, "progressReviews"),
    popUp(`Cancellations (${counts.cancellations})`, "cancellations"),
    popUp(`Expert Witnesses & Witnesses (${counts.witnesses})`, "witnesses"),
  ];
}
