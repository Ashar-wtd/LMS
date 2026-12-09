import { getOwnFormPage, OWN_FORMS, type OwnFormId } from "@/config/forms";
import {
  EVIDENCE_FILES_PAGE,
  getLearnerPath,
  LEARNER_CALENDAR_PATH,
  LEARNER_PORTAL_PATH,
  LEARNING_SUPPORT_FORM_PAGE,
  LEARNING_JOURNALS_PATH,
  OWN_EVIDENCE_PATH,
  OWN_PORTFOLIO_ID,
  SUPPORTED_FILE_TYPES_PAGE,
} from "@/config/learner-portfolio";
import type { NavItem, PortalLinks, UserMenuItem } from "@/types/navigation";

/**
 * Address of a page of the learner's own portfolio. These are the same pages
 * a trainer opens from a learner's portfolio, so both portals share them.
 */
const page = (name = "") => getLearnerPath(OWN_PORTFOLIO_ID, name);

/** Address of a page that only the learner's portal has. */
const portalPage = (name: string) => `${LEARNER_PORTAL_PATH}/${name}`;

export const LEARNER_COURSES_PATH = portalPage("courses");
export const LEARNER_PROFILE_PATH = portalPage("profile");
export const LEARNER_EMAIL_PREFERENCES_PATH = portalPage("email-preference");

export const LEARNER_PORTAL_LINKS: PortalLinks = {
  home: page(),
  tasks: page("tasks"),
  messages: page("messages"),
};

// TODO: the Help Centre and most pages of the user menu are not built for the
// learner yet. They 404 until designed.
export const LEARNER_NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: page(),
    icon: "dashboard",
    breadcrumbParent: "Dashboards",
    subPages: [
      // The learner's own forms. Listed before the Forms tab, which their
      // addresses start with.
      ...(Object.keys(OWN_FORMS) as OwnFormId[]).map((formId) => ({
        label: OWN_FORMS[formId].name,
        href: page(getOwnFormPage(formId)),
        parentIsUser: true,
      })),
      {
        label: "5.Learning Support Form",
        href: page(LEARNING_SUPPORT_FORM_PAGE),
        parentIsUser: true,
      },
      // The other three tabs of the portfolio.
      { label: "Dashboard", href: page("manage") },
      { label: "Dashboard", href: page("progress") },
      { label: "Dashboard", href: page("forms") },
      { label: "Plan Of Activity/action", href: page("plan-of-activity") },
      { label: "Progress Review Details", href: page("progress-reviews") },
      { label: "Unit", href: page("learning-aim/units") },
      { label: "My Profile", href: LEARNER_PROFILE_PATH },
      // Pages opened from the dashboard, shown under the learner's name.
      { label: "Calendar", href: LEARNER_CALENDAR_PATH, parentIsUser: true },
      { label: "Activity Log", href: page("activity"), parentIsUser: true },
      {
        label: "Learning Activity Evidence",
        href: page(EVIDENCE_FILES_PAGE),
        parentIsUser: true,
      },
      { label: "Visits", href: page("visits"), parentIsUser: true },
      {
        label: "Download Portfolio",
        href: page("download-portfolio"),
        parentIsUser: true,
      },
      // Listed before the witnesses page, which its address starts with.
      {
        label: "Create Expert/ Witnesses",
        href: page("witnesses/new"),
        parentIsUser: true,
      },
      {
        label: "Expert/ Witnesses",
        href: page("witnesses"),
        parentIsUser: true,
      },
      { label: "Showcase", href: page("showcase"), parentIsUser: true },
      { label: "Gap Analysis", href: page("gap-analysis"), parentIsUser: true },
      {
        label: "Learning Journey",
        href: page("learning-journey"),
        parentIsUser: true,
      },
      {
        label: "Supported file format",
        href: page(SUPPORTED_FILE_TYPES_PAGE),
        parentIsUser: true,
      },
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
    href: OWN_EVIDENCE_PATH,
    icon: "evidence",
    breadcrumbParent: "Dashboards",
    // The learning activities are listed on this page, so their own pages belong to it.
    subPages: [
      { label: "Learning Activities", href: page("learning-activities") },
    ],
  },
  {
    label: "Learning Journals",
    href: LEARNING_JOURNALS_PATH,
    icon: "journals",
    breadcrumbParent: "Dashboards",
    subPages: [{ label: "Timesheets", href: page("timesheet") }],
  },
  {
    label: "Scorecard",
    href: page("scorecards"),
    icon: "scorecard",
    breadcrumbParent: "Dashboards",
    subPages: [
      {
        label: "Create new scorecard",
        href: page("scorecards/new"),
        parent: "Scorecard",
      },
    ],
  },
  {
    label: "Courses",
    href: LEARNER_COURSES_PATH,
    icon: "classroom",
    breadcrumbParent: "Dashboards",
  },
  {
    label: "Progress",
    href: page("progress-detail"),
    icon: "progress",
    breadcrumbParent: "Dashboards",
    subPages: [
      {
        label: "Progress Unit Details",
        href: page("progress-detail"),
        childrenOnly: true,
      },
    ],
  },
  {
    label: "Resources",
    href: portalPage("resources"),
    icon: "resources",
    breadcrumbParent: "Dashboards",
  },
  {
    label: "Help Centre",
    href: portalPage("help"),
    icon: "help",
    breadcrumbParent: "Dashboards",
  },
  {
    label: "Message",
    href: page("messages"),
    icon: "message",
    breadcrumbParent: "Dashboards",
    breadcrumbLabel: "Messages",
  },
];

export const LEARNER_USER_MENU_ITEMS: UserMenuItem[] = [
  { label: "Set Status", opens: "status" },
  { label: "My Profile", href: LEARNER_PROFILE_PATH },
  // TODO: this page and the last two are not designed yet, so they 404.
  { label: "Email preference", href: LEARNER_EMAIL_PREFERENCES_PATH },
  { label: "My Activity", href: page("activity") },
  { label: "User Guide", href: portalPage("user-guide") },
  { label: "System Announcements", href: portalPage("announcements") },
];
