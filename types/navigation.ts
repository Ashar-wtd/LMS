/** Keys of the icons the sidebar can render. See components/portal/nav-icon.tsx. */
export type NavIconName =
  | "dashboard"
  | "tasks"
  | "courses"
  | "message"
  | "reports"
  | "resources"
  | "help";

export interface NavItem {
  label: string;
  href: string;
  icon: NavIconName;
  /** First breadcrumb shown before the label, e.g. "Dashboards / Dashboard". */
  breadcrumbParent?: string;
  /** When set, the item shows a chevron and expands to list these links. */
  children?: Pick<NavItem, "label" | "href">[];
}

export interface UserMenuItem {
  label: string;
  href: string;
}

export interface PortalUser {
  name: string;
  role: string;
  avatarUrl?: string;
}
