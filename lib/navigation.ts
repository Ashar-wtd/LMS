import type { NavItem, NavLink } from "@/types/navigation";

/** True when `pathname` is the link's page or a page beneath it. */
function isWithin(link: NavLink, pathname: string): boolean {
  if (pathname.startsWith(`${link.href}/`)) return true;
  return pathname === link.href && !link.childrenOnly;
}

/** The sub-page of `item` that the current path is on, if any. */
function findSubPage(item: NavItem, pathname: string): NavLink | undefined {
  return item.subPages?.find((subPage) => isWithin(subPage, pathname));
}

/** True when the current path is the item's page, a page beneath it or one of its sub-pages. */
export function isNavItemActive(item: NavItem, pathname: string): boolean {
  return isWithin(item, pathname) || findSubPage(item, pathname) !== undefined;
}

/**
 * Breadcrumb labels for the current path, e.g. ["Dashboards", "Dashboard"].
 * `userName` is the crumb used by sub-pages that sit under the user's name.
 */
export function getBreadcrumbs(
  items: NavItem[],
  pathname: string,
  userName: string,
): string[] {
  const active = items.find((item) => isNavItemActive(item, pathname));
  if (!active) return [];

  const subPage = findSubPage(active, pathname);
  const parent = subPage?.parentIsUser ? userName : subPage?.parent;

  return [
    active.breadcrumbParent,
    parent,
    subPage?.label ?? active.breadcrumbLabel ?? active.label,
  ].filter((label) => label !== undefined);
}
