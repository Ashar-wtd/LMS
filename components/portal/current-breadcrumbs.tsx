"use client";

import { usePathname } from "next/navigation";
import { Breadcrumbs } from "@/components/portal/breadcrumbs";
import { getBreadcrumbs } from "@/lib/navigation";
import type { NavItem } from "@/types/navigation";

interface CurrentBreadcrumbsProps {
  navItems: NavItem[];
  /** The signed-in user's name, which some pages show as a breadcrumb. */
  userName: string;
}

/** Breadcrumbs for the page the user is on. Render it inside Suspense. */
export function CurrentBreadcrumbs({
  navItems,
  userName,
}: CurrentBreadcrumbsProps) {
  const pathname = usePathname();
  return <Breadcrumbs items={getBreadcrumbs(navItems, pathname, userName)} />;
}
