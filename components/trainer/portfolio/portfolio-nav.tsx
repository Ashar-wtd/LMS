import Link from "next/link";
import {
  Calendar,
  CalendarCheck,
  ChevronRight,
  Files,
  Globe,
  Layers,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import {
  getActivityShortcuts,
  getPortfolioTabs,
  type ActivityShortcutIcon,
} from "@/config/learner-portfolio";
import { cn } from "@/lib/cn";

const SHORTCUT_ICONS: Record<ActivityShortcutIcon, LucideIcon> = {
  activity: Globe,
  evidence: Files,
  timesheet: CalendarCheck,
  visit: Calendar,
  message: MessageCircle,
  task: Layers,
};

interface PortfolioNavProps {
  learnerId: string;
  /** Label of the tab the current page belongs to. */
  activeTab: string;
}

/** Tabs across the top of a learner's portfolio, with the Activity shortcuts beneath. */
export function PortfolioNav({ learnerId, activeTab }: PortfolioNavProps) {
  return (
    <nav
      aria-label="Learner portfolio"
      className="rounded-lg border border-neutral-200 bg-white p-4"
    >
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {getPortfolioTabs(learnerId).map((tab) => {
          const isActive = tab.label === activeTab;

          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "border-b-2 pb-0.5",
                  isActive
                    ? "border-neutral-900 font-semibold text-neutral-900"
                    : "border-transparent text-neutral-500 hover:text-neutral-900",
                )}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <ul className="mt-4 flex flex-wrap gap-3">
        {getActivityShortcuts(learnerId).map((shortcut) => {
          const Icon = SHORTCUT_ICONS[shortcut.icon];

          return (
            <li key={shortcut.href}>
              <Link
                href={shortcut.href}
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-neutral-200 px-3 text-xs text-neutral-900 hover:border-neutral-300 hover:bg-neutral-50"
              >
                <Icon className="size-4" aria-hidden="true" />
                {shortcut.label}
                <ChevronRight
                  className="size-3.5 text-neutral-400"
                  aria-hidden="true"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
