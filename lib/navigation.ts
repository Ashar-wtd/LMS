import type { NavItem } from "@/types/navigation";

/** True when the current path is the item's page or a page beneath it. */
export function isNavItemActive(item: NavItem, pathname: string): boolean {
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

/** Breadcrumb labels for the current path, e.g. ["Dashboards", "Dashboard"]. */
export function getBreadcrumbs(items: NavItem[], pathname: string): string[] {
  const active = items.find((item) => isNavItemActive(item, pathname));
  if (!active) return [];

  return active.breadcrumbParent
    ? [active.breadcrumbParent, active.label]
    : [active.label];
}
