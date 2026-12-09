import type { ReactNode } from "react";
import { PortalShell } from "@/components/portal/portal-shell";
import {
  LEARNER_NAV_ITEMS,
  LEARNER_PORTAL_LINKS,
  LEARNER_USER_MENU_ITEMS,
} from "@/config/learner-nav";
import { getCurrentLearner } from "@/lib/current-user";
import { inter } from "@/lib/fonts";
import { getMessageMenuData } from "@/lib/mock/messages";
import { getTaskMenuData } from "@/lib/mock/tasks";

/** Frame of the learner's own portal: the same shell as the trainer's, with the learner's menus. */
export default async function LearnerLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [user, taskMenu, messageMenu] = await Promise.all([
    getCurrentLearner(),
    // TODO: load the learner's own tasks once the task API exists.
    getTaskMenuData(),
    getMessageMenuData(),
  ]);

  return (
    <div className={inter.className}>
      <PortalShell
        navItems={LEARNER_NAV_ITEMS}
        userMenuItems={LEARNER_USER_MENU_ITEMS}
        links={LEARNER_PORTAL_LINKS}
        user={user}
        taskMenu={taskMenu}
        messageMenu={messageMenu}
      >
        {children}
      </PortalShell>
    </div>
  );
}
