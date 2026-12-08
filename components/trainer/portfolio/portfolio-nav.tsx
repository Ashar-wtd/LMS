import type { ReactNode } from "react";
import Link from "next/link";
import {
  Calendar,
  CalendarCheck,
  ChartLine,
  ChartPie,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Download,
  Files,
  Globe,
  Layers,
  MessageCircle,
  Presentation,
  ScanSearch,
  Target,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import {
  getPortfolioTabs,
  getShortcuts,
  type PortfolioTab,
  type ShortcutIcon,
} from "@/config/learner-portfolio";
import { cn } from "@/lib/cn";

const SHORTCUT_ICONS: Record<ShortcutIcon, LucideIcon> = {
  activity: Globe,
  evidence: Files,
  timesheet: CalendarCheck,
  visit: Calendar,
  message: MessageCircle,
  task: Layers,
  download: Download,
  witness: UserCheck,
  aim: Target,
  showcase: Presentation,
  gap: ScanSearch,
  journey: ChartLine,
  scorecard: ClipboardCheck,
  progress: ChartPie,
  form: FileText,
};

interface PortfolioNavProps {
  learnerId: string;
  /** The tab the current page belongs to. Its shortcuts are shown. */
  activeTab: PortfolioTab;
  /** The learner's overall progress, shown on one of the Progress shortcuts. */
  progressPercent: number;
  /** Shown at the right of the tabs, such as the learner's trainer. */
  aside?: ReactNode;
}

/** Tabs across the top of a learner's portfolio, with the active tab's shortcuts beneath. */
export function PortfolioNav({
  learnerId,
  activeTab,
  progressPercent,
  aside,
}: PortfolioNavProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-neutral-200 bg-white p-4">
      <nav aria-label="Learner portfolio">
        <PortfolioLinks
          learnerId={learnerId}
          activeTab={activeTab}
          progressPercent={progressPercent}
        />
      </nav>
      {aside}
    </div>
  );
}

function PortfolioLinks({
  learnerId,
  activeTab,
  progressPercent,
}: Omit<PortfolioNavProps, "aside">) {
  return (
    <>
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
        {getShortcuts(learnerId, activeTab, progressPercent).map((shortcut) => {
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
    </>
  );
}
