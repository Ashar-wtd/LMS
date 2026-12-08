"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { UnlockDialog } from "@/components/trainer/learning-activities/unlock-dialog";
import { Modal } from "@/components/ui/modal";
import {
  getLearningActivityPath,
  getPlanPath,
  isOwnPortfolio,
} from "@/config/learner-portfolio";
import { usePortfolioPanel } from "@/hooks/use-portfolio-panel";
import { formatOptionalDate, formatShortDate } from "@/lib/format";
import type {
  UnlockOptions,
  UnlockRecipient,
} from "@/types/learning-activities";
import type { PlanSummary } from "@/types/visits";

const HEADERS = [
  "Plan Of Activity/action",
  "Related Tasks",
  "Date",
  "Next Visit Date",
  "Future Planned Tasks",
  "Plan Of Activity/action Locked By",
];

const linkClass = "text-blue-600 underline hover:text-blue-800";

interface PlanListDialogProps {
  learnerId: string;
  plans: PlanSummary[];
  unlock: UnlockOptions;
}

/**
 * "Plan Of Activity/action" pop-up on the portfolio: the learner's plans, and
 * who has locked each one.
 */
export function PlanListDialog({
  learnerId,
  plans: initialPlans,
  unlock,
}: PlanListDialogProps) {
  const panel = usePortfolioPanel("plans");
  // Only a trainer can unlock a plan. The learner just sees who locked it.
  const canUnlock = !isOwnPortfolio(learnerId);

  const [plans, setPlans] = useState(initialPlans);
  // Id of the plan being unlocked. Its pop-up takes the place of the list.
  const [unlockingId, setUnlockingId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const unlockingPlan = plans.find(({ id }) => id === unlockingId);

  function handleClose() {
    setNotice("");
    panel.close();
  }

  function handleUnlock(planId: string, recipient: UnlockRecipient) {
    // TODO: send the unlock, with its reason, to the plan API.
    setPlans((current) =>
      current.map((plan) =>
        plan.id === planId ? { ...plan, lockedBy: null } : plan,
      ),
    );
    setUnlockingId(null);
    setNotice(
      `The plan now shows as unlocked to ${recipient.name}, on this page only. Unlocking is not connected to a server yet.`,
    );
  }

  if (!panel.isOpen) return null;

  if (unlockingPlan) {
    return (
      <UnlockDialog
        title="Unlock Plan Of Activity/action"
        subject="Plan Of Activity/action"
        facts={[
          {
            label: "Plan Of Activity/action Locked By",
            value: unlockingPlan.lockedBy ?? "Nobody",
          },
          { label: "Default Tutor", value: unlock.defaultTutorName },
        ]}
        recipients={unlock.recipients}
        onUnlock={(recipient) => handleUnlock(unlockingPlan.id, recipient)}
        // Closing the question goes back to the list of plans.
        onClose={() => setUnlockingId(null)}
      />
    );
  }

  return (
    <Modal
      open
      size="lg"
      title={`Plan Of Activity/action (${plans.length})`}
      onClose={handleClose}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[38rem] border-collapse text-center text-xs text-neutral-900">
          <thead>
            <tr className="border-b border-neutral-200 text-neutral-500">
              {HEADERS.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-3 py-2.5 font-normal first:text-left [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200"
                >
                  <span className="mx-auto block max-w-28 first:mx-0">
                    {header}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {plans.length === 0 && (
              <tr>
                <td colSpan={HEADERS.length} className="py-6 text-neutral-500">
                  This learner has no Plan Of Activity/action yet.
                </td>
              </tr>
            )}
            {plans.map((plan) => (
              <tr key={plan.id} className="border-b border-neutral-200">
                <td className="max-w-40 px-3 py-3 text-left">
                  <Link
                    href={getPlanPath(learnerId, plan.id)}
                    className={linkClass}
                  >
                    {plan.title}
                  </Link>
                </td>
                <td className="px-3 py-3">
                  {plan.relatedTasks.length === 0 && "None"}
                  {plan.relatedTasks.map((task, index) => (
                    <Fragment key={task.activityRef}>
                      {index > 0 && <br />}
                      <Link
                        href={getLearningActivityPath(
                          learnerId,
                          task.activityRef,
                        )}
                        className={linkClass}
                      >
                        {task.activityRef} ({task.startBy})
                      </Link>
                    </Fragment>
                  ))}
                </td>
                <td className="px-3 py-3">{formatShortDate(plan.date)}</td>
                <td className="px-3 py-3">
                  {formatOptionalDate(plan.nextVisitDate) || "Not set"}
                </td>
                <td className="px-3 py-3">{plan.futurePlannedTaskCount}</td>
                <td className="px-3 py-3">
                  {plan.lockedBy && !canUnlock && plan.lockedBy}
                  {plan.lockedBy && canUnlock ? (
                    <button
                      type="button"
                      onClick={() => setUnlockingId(plan.id)}
                      aria-label={`Locked by ${plan.lockedBy}: unlock this plan`}
                      className="text-blue-600 hover:underline"
                    >
                      {plan.lockedBy}
                    </button>
                  ) : (
                    !plan.lockedBy && "Not locked"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p role="status" className="mt-3 text-xs text-neutral-600 empty:hidden">
        {notice}
      </p>
    </Modal>
  );
}
