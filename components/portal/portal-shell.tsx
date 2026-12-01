"use client";

import { usePathname } from "next/navigation";
import { useCallback, useState, type ReactNode } from "react";
import { Sidebar } from "@/components/portal/sidebar";
import { Topbar } from "@/components/portal/topbar";
import { cn } from "@/lib/cn";
import { getBreadcrumbs } from "@/lib/navigation";
import type { NavItem, PortalUser, UserMenuItem } from "@/types/navigation";

interface PortalShellProps {
  navItems: NavItem[];
  userMenuItems: UserMenuItem[];
  user: PortalUser;
  children: ReactNode;
}

/** Page frame shared by every portal page: sidebar, top bar and content area. */
export function PortalShell({
  navItems,
  userMenuItems,
  user,
  children,
}: PortalShellProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const closeMobileNav = useCallback(() => setMobileNavOpen(false), []);

  return (
    <div className="relative flex h-dvh overflow-hidden bg-white text-neutral-900">
      {mobileNavOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={closeMobileNav}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      )}

      <Sidebar
        items={navItems}
        collapsed={collapsed}
        onToggleCollapsed={() => setCollapsed((value) => !value)}
        onNavigate={closeMobileNav}
        className={cn(
          "fixed inset-y-0 left-0 z-40 transition-transform lg:static lg:translate-x-0",
          mobileNavOpen ? "translate-x-0" : "-translate-x-full",
        )}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          breadcrumbs={getBreadcrumbs(navItems, pathname)}
          user={user}
          userMenuItems={userMenuItems}
          onOpenMobileNav={() => setMobileNavOpen(true)}
        />
        {/*
          `relative` keeps visually hidden (sr-only) text inside this scroll
          area. Without it, that text is positioned against the page and makes
          the whole page scroll.
        */}
        <main className="relative flex-1 overflow-y-auto px-4 py-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
