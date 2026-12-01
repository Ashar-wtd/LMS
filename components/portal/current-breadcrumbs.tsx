"use client";

import { usePathname } from "next/navigation";
import { Breadcrumbs } from "@/components/portal/breadcrumbs";
import { getBreadcrumbs } from "@/lib/navigation";
import type { NavItem } from "@/types/navigation";

interface CurrentBreadcrumbsProps {
  navItems: NavItem[];
}

/** Breadcrumbs for the page the user is on. Render it inside Suspense. */
export function CurrentBreadcrumbs({ navItems }: CurrentBreadcrumbsProps) {
  const pathname = usePathname();
  return <Breadcrumbs items={getBreadcrumbs(navItems, pathname)} />;
}
