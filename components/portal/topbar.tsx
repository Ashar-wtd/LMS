import { Bell, Mail, Menu } from "lucide-react";
import { AccountSearch } from "@/components/portal/account-search";
import { Breadcrumbs } from "@/components/portal/breadcrumbs";
import { IconBadgeButton } from "@/components/portal/icon-badge-button";
import { UserMenu } from "@/components/portal/user-menu";
import type { PortalUser, UserMenuItem } from "@/types/navigation";

interface TopbarProps {
  breadcrumbs: string[];
  user: PortalUser;
  userMenuItems: UserMenuItem[];
  onOpenMobileNav: () => void;
}

export function Topbar({
  breadcrumbs,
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
        <Breadcrumbs items={breadcrumbs} />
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
