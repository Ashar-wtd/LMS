import type { ReactNode } from "react";
import { PortalShell } from "@/components/portal/portal-shell";
import {
  IQA_NAV_ITEMS,
  IQA_PORTAL_LINKS,
  IQA_USER_MENU_ITEMS,
} from "@/config/iqa-nav";
import { getCurrentIqa } from "@/lib/current-user";
import { inter } from "@/lib/fonts";
import { getMessageMenuData } from "@/lib/mock/messages";
import { getTaskMenuData } from "@/lib/mock/tasks";

/** Frame of the Internal Quality Assurer's portal: the same shell as the other two, with the IQA's menus. */
export default async function IqaLayout({ children }: { children: ReactNode }) {
  const [user, taskMenu, messageMenu] = await Promise.all([
    getCurrentIqa(),
    // TODO: load the IQA's own tasks once the task API exists.
    getTaskMenuData(),
    getMessageMenuData(),
  ]);

  return (
    <div className={inter.className}>
      <PortalShell
        navItems={IQA_NAV_ITEMS}
        userMenuItems={IQA_USER_MENU_ITEMS}
        links={IQA_PORTAL_LINKS}
        user={user}
        taskMenu={taskMenu}
        messageMenu={messageMenu}
      >
        {children}
      </PortalShell>
    </div>
  );
}
