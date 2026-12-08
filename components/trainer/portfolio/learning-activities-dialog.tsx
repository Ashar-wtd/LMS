"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import {
  getLearningActivityPath,
  getPlanPath,
  isOwnPortfolio,
  type PortfolioPanel,
} from "@/config/learner-portfolio";
import { usePortfolioPanel } from "@/hooks/use-portfolio-panel";
import { ACTION_COMPLETED_LABEL } from "@/lib/learning-activities";
import { formatShortDate, formatWeekdayDate } from "@/lib/format";
import type { LearningActivityList } from "@/types/learning-activities";

const HEADERS = [
  "Learning Activity Title",
  "Ref",
  "Date",
  "Method",
  "Trainer Activity Time (minutes)",
  "Learner Activity Time (minutes)",
  "Related Plan Of Activity/action",
  "Action Required By",
];

const linkClass = "text-blue-600 underline hover:text-blue-800";
const cellClass = "px-2.5 py-3";

interface LearningActivitiesDialogProps {
  learnerId: string;
  /** Which pop-up this is: the learner's activities, or the cancelled ones. */
  panel: Extract<PortfolioPanel, "learningActivities" | "cancellations">;
  /** Title of the pop-up, without the count. */
  title: string;
  /** Shown instead of rows when there are none. */
  emptyText: string;
  list: Pick<LearningActivityList, "activities" | "plans">;
}

/**
 * "Learning Activities" and "Cancellations" pop-ups on the portfolio. Both
 * are a read-only list of learning activities in the same columns. Times are
 * corrected and activities unlocked on the Learning Activities page.
 */
export function LearningActivitiesDialog({
  learnerId,
  panel: panelName,
  title,
  emptyText,
  list,
}: LearningActivitiesDialogProps) {
  const panel = usePortfolioPanel(panelName);
  if (!panel.isOpen) return null;

  const { activities, plans } = list;

  return (
    <Modal
      open
      size="lg"
      title={`${title} (${activities.length})`}
      onClose={panel.close}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[42rem] border-collapse text-center text-xs text-neutral-900">
          <thead>
            <tr className="border-b border-neutral-200 text-neutral-500">
              {HEADERS.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className={`${cellClass} font-normal [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200`}
                >
                  <span className="mx-auto block max-w-24">{header}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activities.length === 0 && (
              <tr>
                <td colSpan={HEADERS.length} className="py-6 text-neutral-500">
                  {emptyText}
                </td>
              </tr>
            )}
            {activities.map((activity) => {
              const href = getLearningActivityPath(learnerId, activity.ref);
              const plan = plans.find(({ id }) => id === activity.planId);

              return (
                <tr key={activity.id} className="border-b border-neutral-200">
                  <td className={cellClass}>
                    <Link href={href} className={linkClass}>
                      {activity.title}
                    </Link>
                  </td>
                  <td className={cellClass}>
                    <Link
                      href={href}
                      aria-label={`Open learning activity ${activity.ref}`}
                      className={linkClass}
                    >
                      [{activity.ref}]
                    </Link>
                  </td>
                  <td className={cellClass}>
                    {formatShortDate(activity.date)}
                  </td>
                  <td className={cellClass}>{activity.method}</td>
                  <td className={cellClass}>{activity.trainerMinutes}</td>
                  <td className={cellClass}>{activity.learnerMinutes}</td>
                  <td className={cellClass}>
                    {plan ? (
                      <Link
                        href={getPlanPath(learnerId, plan.id)}
                        className={linkClass}
                      >
                        {formatWeekdayDate(plan.date)}
                      </Link>
                    ) : (
                      "None"
                    )}
                  </td>
                  <td className={cellClass}>
                    {activity.actionRequiredBy ?? ACTION_COMPLETED_LABEL}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* The page is where a trainer corrects times and unlocks activities. */}
      {panelName === "learningActivities" && !isOwnPortfolio(learnerId) && (
        <p className="mt-3 text-right text-xs">
          <Link
            href={getLearningActivityPath(learnerId)}
            className="inline-flex items-center gap-1 text-neutral-900 underline underline-offset-2"
          >
            Open the Learning Activities page
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </p>
      )}
    </Modal>
  );
}
