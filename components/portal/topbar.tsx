import { Suspense } from "react";
import { Bell, Mail, Menu } from "lucide-react";
import { AccountSearch } from "@/components/portal/account-search";
import { CurrentBreadcrumbs } from "@/components/portal/current-breadcrumbs";
import { IconBadgeButton } from "@/components/portal/icon-badge-button";
import { UserMenu } from "@/components/portal/user-menu";
import type { NavItem, PortalUser, UserMenuItem } from "@/types/navigation";

interface TopbarProps {
  /** Used to work out the breadcrumbs for the current page. */
  navItems: NavItem[];
  user: PortalUser;
  userMenuItems: UserMenuItem[];
  onOpenMobileNav: () => void;
}

export function Topbar({
  navItems,
  user,
  userMenuItems,
  onOpenMobileNav,
}: TopbarProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-neutral-200 bg-white px-4 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open menu"
          className="rounded-md p-2 text-neutral-700 hover:bg-neutral-100 lg:hidden"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
        {/* Breadcrumbs depend on the URL. See the note in sidebar.tsx. */}
        <Suspense fallback={null}>
          <CurrentBreadcrumbs navItems={navItems} />
        </Suspense>
      </div>

      <div className="flex items-center gap-2">
        <AccountSearch />
        {/* TODO: replace the placeholder counts with real unread counts. */}
        <IconBadgeButton label="Notifications" count={1}>
          <Bell className="size-5" aria-hidden="true" />
        </IconBadgeButton>
        <IconBadgeButton label="Messages" count={1}>
          <Mail className="size-5" aria-hidden="true" />
        </IconBadgeButton>
        <UserMenu user={user} items={userMenuItems} />
      </div>
    </header>
  );
}
