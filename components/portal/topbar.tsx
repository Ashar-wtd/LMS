import { Suspense } from "react";
import { Menu } from "lucide-react";
import { AccountSearch } from "@/components/portal/account-search";
import { CurrentBreadcrumbs } from "@/components/portal/current-breadcrumbs";
import { MessageMenu } from "@/components/portal/message-menu";
import { TaskMenu } from "@/components/portal/task-menu";
import { UserMenu } from "@/components/portal/user-menu";
import type {
  NavItem,
  PortalLinks,
  PortalUser,
  UserMenuItem,
} from "@/types/navigation";
import type { MessageMenuData } from "@/types/messages";
import type { TaskMenuData } from "@/types/tasks";

interface TopbarProps {
  /** Used to work out the breadcrumbs for the current page. */
  navItems: NavItem[];
  user: PortalUser;
  userMenuItems: UserMenuItem[];
  links: PortalLinks;
  taskMenu: TaskMenuData;
  messageMenu: MessageMenuData;
  onOpenMobileNav: () => void;
}

export function Topbar({
  navItems,
  user,
  userMenuItems,
  links,
  taskMenu,
  messageMenu,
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
          <CurrentBreadcrumbs navItems={navItems} userName={user.name} />
        </Suspense>
      </div>

      <div className="flex items-center gap-2">
        <AccountSearch />
        <TaskMenu data={taskMenu} tasksHref={links.tasks} />
        <MessageMenu data={messageMenu} messagesHref={links.messages} />
        <UserMenu user={user} items={userMenuItems} />
      </div>
    </header>
  );
}
