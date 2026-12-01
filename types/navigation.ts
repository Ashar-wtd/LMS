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
  /** Breadcrumb text for this page, when it differs from the sidebar label. */
  breadcrumbLabel?: string;
  /** When set, the item shows a chevron and expands to list these links. */
  children?: NavLink[];
  /**
   * Pages that belong to this item but are not listed in the sidebar.
   * The item stays highlighted on them and they get their own breadcrumb.
   */
  subPages?: NavLink[];
}

export interface NavLink {
  label: string;
  href: string;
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
