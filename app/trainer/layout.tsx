import type { ReactNode } from "react";
import { PortalShell } from "@/components/portal/portal-shell";
import {
  TRAINER_NAV_ITEMS,
  TRAINER_PORTAL_LINKS,
  TRAINER_USER_MENU_ITEMS,
} from "@/config/trainer-nav";
import { getCurrentUser } from "@/lib/current-user";
import { inter } from "@/lib/fonts";
import { getMessageMenuData } from "@/lib/mock/messages";
import { getTaskMenuData } from "@/lib/mock/tasks";

export default async function TrainerLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [user, taskMenu, messageMenu] = await Promise.all([
    getCurrentUser(),
    getTaskMenuData(),
    getMessageMenuData(),
  ]);

  return (
    <div className={inter.className}>
      <PortalShell
        navItems={TRAINER_NAV_ITEMS}
        userMenuItems={TRAINER_USER_MENU_ITEMS}
        links={TRAINER_PORTAL_LINKS}
        user={user}
        taskMenu={taskMenu}
        messageMenu={messageMenu}
      >
        {children}
      </PortalShell>
    </div>
  );
}
