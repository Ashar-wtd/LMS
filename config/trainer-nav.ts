import { FORM_PATHS } from "@/config/trainer-forms";
import { TRAINER_REPORT_ROWS } from "@/config/trainer-reports";
import { REPORTS, REPORTS_BASE_PATH } from "@/lib/reports/registry";
import type { NavItem, PortalLinks, UserMenuItem } from "@/types/navigation";

export const TRAINER_PORTAL_LINKS: PortalLinks = {
  home: "/trainer/dashboard",
  tasks: "/trainer/tasks",
  messages: "/trainer/messages",
};

export const TRAINER_NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/trainer/dashboard",
    icon: "dashboard",
    breadcrumbParent: "Dashboards",
    subPages: [
      { label: "Learner Forms", href: FORM_PATHS.learnerForms },
      {
        label: "Learning Activity Templates",
        href: FORM_PATHS.learningActivityTemplates,
      },
      {
        label: "Plan of activity/Action templates",
        href: FORM_PATHS.planTemplates,
      },
      { label: "Written Questions", href: FORM_PATHS.writtenQuestions },
      { label: "My Profile", href: "/trainer/profile" },
      { label: "My Activity Log", href: "/trainer/activity" },
      { label: "Learner Portfolio", href: "/trainer/learners" },
      { label: "Learner Portfolio", href: "/trainer/portfolio" },
    ],
  },
  {
    label: "Tasks",
    href: "/trainer/tasks",
    icon: "tasks",
    breadcrumbParent: "Dashboards",
    breadcrumbLabel: "Task",
    // The design shows a submenu arrow but not the sub-items. Add them here.
    children: [],
  },
  {
    label: "Courses",
    href: "/trainer/courses",
    icon: "courses",
    breadcrumbParent: "Dashboards",
    breadcrumbLabel: "Course",
  },
  {
    label: "Message",
    href: "/trainer/messages",
    icon: "message",
    breadcrumbParent: "Dashboards",
  },
  {
    label: "Reports",
    href: "/trainer/reports",
    icon: "reports",
    breadcrumbParent: "Dashboards",
    // Each report page gets its own name in the breadcrumb. Reports that have
    // a page use its title. The rest fall back to the label on their card.
    subPages: [
      ...REPORTS.map((report) => ({
        label: report.title,
        href: `${REPORTS_BASE_PATH}/${report.slug}`,
      })),
      ...TRAINER_REPORT_ROWS.flat(),
    ],
  },
  { label: "Resources", href: "/trainer/resources", icon: "resources" },
  { label: "Help Centre", href: "/trainer/help", icon: "help" },
];

export const TRAINER_USER_MENU_ITEMS: UserMenuItem[] = [
  // TODO: the design shows an arrow on "Set Status" but not what it opens.
  { label: "Set Status", href: "/trainer/status" },
  { label: "My Profile", href: "/trainer/profile" },
  { label: "My Activity", href: "/trainer/activity" },
  { label: "User Guide", href: "/trainer/user-guide" },
  { label: "System Announcements", href: "/trainer/announcements" },
];
