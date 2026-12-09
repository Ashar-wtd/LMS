/** Keys of the icons the sidebar can render. See components/portal/nav-icon.tsx. */
export type NavIconName =
  | "dashboard"
  | "tasks"
  | "courses"
  | "message"
  | "reports"
  | "resources"
  | "help"
  | "evidence"
  | "journals"
  | "scorecard"
  | "classroom"
  | "progress"
  | "sampling";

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
  /**
   * For a sub-page: a breadcrumb shown before its own, such as "Scorecard" in
   * "Dashboards / Scorecard / Create new scorecard".
   */
  parent?: string;
  /** For a sub-page: show the signed-in user's name as that breadcrumb. */
  parentIsUser?: boolean;
  /**
   * For a sub-page: only the pages beneath `href` count, not `href` itself.
   * Use it when `href` is the nav item's own page.
   */
  childrenOnly?: boolean;
}

/**
 * A line of the user menu: a link to a page, or the line that opens the
 * "Set a Status" pop-up.
 */
export type UserMenuItem =
  { label: string; href: string } | { label: string; opens: "status" };

export interface PortalUser {
  name: string;
  role: string;
  avatarUrl?: string;
}

/** Pages the frame itself links to, which differ between the portals. */
export interface PortalLinks {
  /** Where the logo goes. */
  home: string;
  /** The task list. One task is at this address followed by "/" and its id. */
  tasks: string;
  messages: string;
}
