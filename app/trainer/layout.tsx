import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import { PortalShell } from "@/components/portal/portal-shell";
import {
  TRAINER_NAV_ITEMS,
  TRAINER_USER_MENU_ITEMS,
} from "@/config/trainer-nav";
import { getCurrentUser } from "@/lib/current-user";
import { getTaskMenuData } from "@/lib/mock/tasks";

const inter = Inter({ subsets: ["latin"] });

export default async function TrainerLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [user, taskMenu] = await Promise.all([
    getCurrentUser(),
    getTaskMenuData(),
  ]);

  return (
    <div className={inter.className}>
      <PortalShell
        navItems={TRAINER_NAV_ITEMS}
        userMenuItems={TRAINER_USER_MENU_ITEMS}
        user={user}
        taskMenu={taskMenu}
      >
        {children}
      </PortalShell>
    </div>
  );
}
