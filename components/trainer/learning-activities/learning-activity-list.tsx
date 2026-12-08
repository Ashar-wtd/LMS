"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, SquareArrowOutUpRight } from "lucide-react";
import { EditableMinutes } from "@/components/trainer/learning-activities/editable-minutes";
import { UnlockDialog } from "@/components/trainer/learning-activities/unlock-dialog";
import { ReportTable } from "@/components/trainer/reports/report-table";
import { smallButtonClass } from "@/components/ui/button-styles";
import { Panel } from "@/components/ui/panel";
import {
  getLearningActivityPath,
  getPlanPath,
} from "@/config/learner-portfolio";
import { formatShortDate, formatWeekdayDate } from "@/lib/format";
import { ACTION_COMPLETED_LABEL } from "@/lib/learning-activities";
import type {
  LearningActivityList as LearningActivityListData,
  LearningActivitySummary,
  UnlockRecipient,
} from "@/types/learning-activities";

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

interface LearningActivityListProps {
  learnerId: string;
  list: LearningActivityListData;
}

/**
 * "Learning Activities": every learning activity of a learner. Until an
 * activity is completed, its times can be corrected in place and it can be
 * unlocked to someone else.
 */
export function LearningActivityList({
  learnerId,
  list,
}: LearningActivityListProps) {
  const { plans, unlock } = list;
  const [activities, setActivities] = useState(list.activities);
  // Id of the activity whose "unlock" pop-up is open.
  const [unlockingId, setUnlockingId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const openActivity = activities.find(({ id }) => id === unlockingId);

  function updateActivity(
    activityId: string,
    changes: Partial<LearningActivitySummary>,
  ) {
    // TODO: save the change through the learning activity API.
    setActivities((current) =>
      current.map((activity) =>
        activity.id === activityId ? { ...activity, ...changes } : activity,
      ),
    );
  }

  function handleUnlockActivity(
    activity: LearningActivitySummary,
    recipient: UnlockRecipient,
  ) {
    // TODO: send the unlock, with its reason, to the learning activity API.
    updateActivity(activity.id, { actionRequiredBy: recipient.role });
    setUnlockingId(null);
    setNotice(
      `${activity.ref} now shows as unlocked to ${recipient.name}, on this page only. Unlocking is not connected to a server yet.`,
    );
  }

  const rows = activities.map((activity) => {
    const activityHref = getLearningActivityPath(learnerId, activity.ref);
    const plan = plans.find(({ id }) => id === activity.planId);
    const planLabel = plan
      ? `Plan Of Activity/action - ${formatWeekdayDate(plan.date)}`
      : "None";
    const isCompleted = activity.actionRequiredBy === null;
    const actionLabel = activity.actionRequiredBy ?? ACTION_COMPLETED_LABEL;

    return {
      key: activity.id,
      cells: [
        {
          text: activity.title,
          content: (
            <Link
              href={activityHref}
              className="inline-flex items-center gap-2 text-left"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-700">
                <SquareArrowOutUpRight
                  className="size-3.5"
                  aria-hidden="true"
                />
              </span>
              <span className={linkClass}>{activity.title}</span>
            </Link>
          ),
        },
        {
          text: activity.ref,
          content: (
            <Link
              href={activityHref}
              aria-label={`Open learning activity ${activity.ref}`}
              className={linkClass}
            >
              [{activity.ref}]
            </Link>
          ),
        },
        {
          text: formatShortDate(activity.date),
          content: formatShortDate(activity.date),
        },
        { text: activity.method, content: activity.method },
        {
          text: String(activity.trainerMinutes),
          content: isCompleted ? (
            activity.trainerMinutes
          ) : (
            <EditableMinutes
              label={`trainer activity time of ${activity.ref}`}
              value={activity.trainerMinutes}
              onChange={(trainerMinutes) =>
                updateActivity(activity.id, { trainerMinutes })
              }
            />
          ),
        },
        {
          text: String(activity.learnerMinutes),
          content: isCompleted ? (
            activity.learnerMinutes
          ) : (
            <EditableMinutes
              label={`learner activity time of ${activity.ref}`}
              value={activity.learnerMinutes}
              onChange={(learnerMinutes) =>
                updateActivity(activity.id, { learnerMinutes })
              }
            />
          ),
        },
        {
          text: planLabel,
          content: plan ? (
            <Link href={getPlanPath(learnerId, plan.id)} className={linkClass}>
              {planLabel}
            </Link>
          ) : (
            planLabel
          ),
        },
        {
          text: actionLabel,
          content: isCompleted ? (
            actionLabel
          ) : (
            <button
              type="button"
              onClick={() => setUnlockingId(activity.id)}
              aria-label={`${actionLabel}: unlock learning activity ${activity.ref}`}
              className="text-blue-600 hover:underline"
            >
              {actionLabel}
            </button>
          ),
        },
      ],
    };
  });

  return (
    <>
      <Panel
        title={`Learning Activities (${activities.length})`}
        action={
          // TODO: the "create" form is not designed yet. A learning activity
          // is made from a template for now.
          <Link
            href="/trainer/forms/learning-activity-templates"
            className={smallButtonClass}
          >
            Create learning activity
            <Plus className="size-3.5" aria-hidden="true" />
          </Link>
        }
      >
        <ReportTable headers={HEADERS} rows={rows} />
        <p role="status" className="mt-3 text-xs text-neutral-600 empty:hidden">
          {notice}
        </p>
      </Panel>

      {openActivity && (
        <UnlockDialog
          // A new key makes the pop-up start fresh for each activity.
          key={openActivity.id}
          title="Unlock Learning Activity"
          subject="learning activity"
          facts={[
            { label: "Learning Activity Ref", value: openActivity.ref },
            {
              label: "Currently Assigned to:",
              value: openActivity.actionRequiredBy ?? ACTION_COMPLETED_LABEL,
            },
            { label: "Default Tutor", value: unlock.defaultTutorName },
          ]}
          recipients={unlock.recipients}
          onUnlock={(recipient) =>
            handleUnlockActivity(openActivity, recipient)
          }
          onClose={() => setUnlockingId(null)}
        />
      )}
    </>
  );
}
