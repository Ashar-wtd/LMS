import Link from "next/link";
import { List, ListChecks, Target, type LucideIcon } from "lucide-react";
import { BackLink } from "@/components/ui/back-link";
import {
  getLearnerPath,
  getLearningAimPath,
  LEARNING_AIM_PAGES,
  type LearningAimPage,
} from "@/config/learner-portfolio";
import { cn } from "@/lib/cn";

const PAGE_ICONS: Record<LearningAimPage, LucideIcon> = {
  aims: Target,
  selection: ListChecks,
  units: List,
};

interface AimsPageHeaderProps {
  learnerId: string;
  /** The page being shown. Its button is the black one. */
  current: LearningAimPage;
  title: string;
}

/** Title with a back arrow, and the three buttons that switch between the Learning Aim pages. */
export function AimsPageHeader({
  learnerId,
  current,
  title,
}: AimsPageHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink
          href={getLearnerPath(learnerId, "manage")}
          label="Back to learner portfolio"
        />
        <h1 className="text-xl font-bold text-neutral-900">{title}</h1>
      </div>

      <nav aria-label="Learning aim pages">
        <ul className="flex flex-wrap gap-3">
          {(Object.keys(LEARNING_AIM_PAGES) as LearningAimPage[]).map(
            (page) => {
              const Icon = PAGE_ICONS[page];
              const isCurrent = page === current;

              return (
                <li key={page}>
                  <Link
                    href={getLearningAimPath(learnerId, page)}
                    aria-current={isCurrent ? "page" : undefined}
                    className={cn(
                      "flex h-10 w-40 items-center gap-2.5 rounded-lg border px-3 text-xs",
                      isCurrent
                        ? "border-neutral-900 bg-neutral-900 text-white"
                        : "border-neutral-200 bg-white text-neutral-900 hover:bg-neutral-50",
                    )}
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    {LEARNING_AIM_PAGES[page].label}
                  </Link>
                </li>
              );
            },
          )}
        </ul>
      </nav>
    </div>
  );
}
