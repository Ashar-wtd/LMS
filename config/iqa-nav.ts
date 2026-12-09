import type { NavItem, PortalLinks, UserMenuItem } from "@/types/navigation";

export const IQA_PORTAL_PATH = "/iqa";

/** Address of a page of the IQA portal. */
const page = (name: string) => `${IQA_PORTAL_PATH}/${name}`;

export const IQA_PROFILE_PATH = page("profile");
export const IQA_EMAIL_PREFERENCES_PATH = page("email-preference");

export const IQA_PORTAL_LINKS: PortalLinks = {
  home: page("dashboard"),
  tasks: page("tasks"),
  messages: page("messages"),
};

// TODO: only the dashboard, Message and My Profile are built for the IQA.
// Every other page here 404s until it is designed.
export const IQA_NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: IQA_PORTAL_LINKS.home,
    icon: "dashboard",
    breadcrumbParent: "Dashboards",
    subPages: [{ label: "My Profile", href: IQA_PROFILE_PATH }],
  },
  {
    label: "Tasks",
    href: IQA_PORTAL_LINKS.tasks,
    icon: "tasks",
    breadcrumbParent: "Dashboards",
    breadcrumbLabel: "Task",
    // The design shows a submenu arrow but not the sub-items. Add them here.
    children: [],
  },
  {
    label: "Unit Sampling",
    href: page("unit-sampling"),
    icon: "sampling",
    breadcrumbParent: "Dashboards",
  },
  {
    label: "Message",
    href: IQA_PORTAL_LINKS.messages,
    icon: "message",
    breadcrumbParent: "Dashboards",
    breadcrumbLabel: "Messages",
  },
  {
    label: "Reports",
    href: page("reports"),
    icon: "reports",
    breadcrumbParent: "Dashboards",
  },
  { label: "Resources", href: page("resources"), icon: "resources" },
  { label: "Help Centre", href: page("help"), icon: "help" },
];

export const IQA_USER_MENU_ITEMS: UserMenuItem[] = [
  { label: "My Profile", href: IQA_PROFILE_PATH },
  { label: "Display settings", href: page("display-settings") },
  { label: "Email preference", href: IQA_EMAIL_PREFERENCES_PATH },
  { label: "My Activity", href: page("activity") },
  { label: "User Guide", href: page("user-guide") },
  { label: "System Announcements", href: page("announcements") },
];

interface ReportGroup {
  title: string;
  links: { label: string; href: string }[];
}

const report = (scope: string, label: string, name: string) => ({
  label,
  href: page(`reports/${scope}/${name}`),
});

/** The two rows of report buttons on the dashboard. */
export const IQA_DATABASE_REPORTS: ReportGroup[] = [
  {
    title: "Learner’s Database Report (My Report)",
    links: [
      report("my", "Learner View", "learner-view"),
      report("my", "Learner Learning Aims View", "learner-learning-aims-view"),
    ],
  },
  {
    title: "Learner’s Database Report (Centre Report)",
    links: [
      report("centre", "Learner View", "learner-view"),
      report(
        "centre",
        "Learner Learning Aims View",
        "learner-learning-aims-view",
      ),
      report("centre", "ILR Data", "ilr-data"),
    ],
  },
];

/** The "Other Options" list on the dashboard. */
export const IQA_OTHER_OPTIONS = [
  { label: "Plan of activity/action schedules", href: page("plan-schedules") },
  { label: "Trainer observations", href: page("trainer-observations") },
  { label: "Calendar", href: page("calendar") },
  { label: "Forms", href: page("forms") },
  {
    label: "IQA-ready learning activities",
    href: page("iqa-ready-learning-activities"),
  },
  { label: "Sampling policies", href: page("sampling-policies") },
  { label: "Learner interviews", href: page("learner-interviews") },
];
