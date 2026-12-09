import {
  getLearnerPath,
  LEARNER_PORTAL_PATH,
  OWN_PORTFOLIO_ID,
} from "@/config/learner-portfolio";
import type { NavItem, PortalLinks, UserMenuItem } from "@/types/navigation";

/**
 * Address of a page of the learner's own portfolio. These are the same pages
 * a trainer opens from a learner's portfolio, so both portals share them.
 */
const page = (name = "") => getLearnerPath(OWN_PORTFOLIO_ID, name);

/** Address of a page that only the learner's portal has. */
const portalPage = (name: string) => `${LEARNER_PORTAL_PATH}/${name}`;

export const LEARNER_PORTAL_LINKS: PortalLinks = {
  home: page(),
  tasks: page("tasks"),
  messages: page("messages"),
};

// TODO: only the dashboard, the plan and the learning activity pages are
// built for the learner so far. The other links 404 until their designs arrive.
export const LEARNER_NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: page(),
    icon: "dashboard",
    breadcrumbParent: "Dashboards",
    subPages: [
      // The other three tabs of the portfolio.
      { label: "Dashboard", href: page("manage") },
      { label: "Dashboard", href: page("progress") },
      { label: "Dashboard", href: page("forms") },
      { label: "Plan Of Activity/action", href: page("plan-of-activity") },
      { label: "Learning Activities", href: page("learning-activities") },
    ],
  },
  {
    label: "Tasks",
    href: page("tasks"),
    icon: "tasks",
    breadcrumbParent: "Dashboards",
    breadcrumbLabel: "Task",
    // The design shows a submenu arrow but not the sub-items. Add them here.
    children: [],
  },
  {
    label: "Evidence",
    href: page("learning-activity-evidence"),
    icon: "evidence",
  },
  {
    label: "Learning Journals",
    href: portalPage("learning-journals"),
    icon: "journals",
  },
  { label: "Scorecard", href: page("scorecards"), icon: "scorecard" },
  { label: "Classroom", href: portalPage("classroom"), icon: "classroom" },
  { label: "Progress", href: page("progress-detail"), icon: "progress" },
  { label: "Resources", href: portalPage("resources"), icon: "resources" },
  { label: "Help Centre", href: portalPage("help"), icon: "help" },
  { label: "Message", href: page("messages"), icon: "message" },
];

export const LEARNER_USER_MENU_ITEMS: UserMenuItem[] = [
  // TODO: the design shows an arrow on each of these but not what it opens.
  { label: "Set Status", href: portalPage("status") },
  { label: "My Profile", href: portalPage("profile") },
  { label: "Email preference", href: portalPage("email-preference") },
  { label: "My Activity", href: page("activity") },
  { label: "User Guide", href: portalPage("user-guide") },
  { label: "System Announcements", href: portalPage("announcements") },
];
