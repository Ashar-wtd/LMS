import type { LearnerPortfolio } from "@/types/learner-portfolio";

export const LEARNERS_BASE_PATH = "/trainer/learners";

/** Address of a learner's portfolio, or of a page inside it. */
export function getLearnerPath(learnerId: string, page = ""): string {
  const base = `${LEARNERS_BASE_PATH}/${encodeURIComponent(learnerId)}`;
  return page ? `${base}/${page}` : base;
}

export interface PortfolioLink {
  label: string;
  href: string;
}

/**
 * Tabs across the top of the portfolio. "Activity" is the portfolio page itself.
 * TODO: the other three tabs are not designed yet, so their pages do not exist.
 */
export function getPortfolioTabs(learnerId: string): PortfolioLink[] {
  return [
    { label: "Activity", href: getLearnerPath(learnerId) },
    { label: "Manage", href: getLearnerPath(learnerId, "manage") },
    { label: "Progress", href: getLearnerPath(learnerId, "progress") },
    { label: "Forms", href: getLearnerPath(learnerId, "forms") },
  ];
}

export type ActivityShortcutIcon =
  "activity" | "evidence" | "timesheet" | "visit" | "message" | "task";

export interface ActivityShortcut extends PortfolioLink {
  icon: ActivityShortcutIcon;
}

/** Shortcut buttons under the "Activity" tab. Only the first has a page so far. */
export function getActivityShortcuts(learnerId: string): ActivityShortcut[] {
  return [
    {
      label: "Activity",
      icon: "activity",
      href: getLearnerPath(learnerId, "activity"),
    },
    {
      label: "Learning Activity Evidence",
      icon: "evidence",
      href: getLearnerPath(learnerId, "learning-activities"),
    },
    {
      label: "Timesheet",
      icon: "timesheet",
      href: getLearnerPath(learnerId, "timesheet"),
    },
    {
      label: "Visit",
      icon: "visit",
      href: getLearnerPath(learnerId, "visits"),
    },
    {
      label: "Message",
      icon: "message",
      href: getLearnerPath(learnerId, "messages"),
    },
    { label: "Task", icon: "task", href: getLearnerPath(learnerId, "tasks") },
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
