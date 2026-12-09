"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { ReportTable } from "@/components/trainer/reports/report-table";
import { smallButtonClass } from "@/components/ui/button-styles";
import { InlineSelect } from "@/components/ui/inline-select";
import {
  getLearningActivityPath,
  getPlanPath,
  OWN_PORTFOLIO_ID,
} from "@/config/learner-portfolio";
import { toggleId } from "@/lib/criteria-tree";
import { formatShortDate, formatWeekdayDate } from "@/lib/format";
import { ACTION_COMPLETED_LABEL } from "@/lib/learning-activities";
import type { LearningActivityList } from "@/types/learning-activities";

const HEADERS = [
  "Date",
  "Ref",
  "Learning Activity Title",
  "Method",
  "Trainer Learning Activity Time (minutes)",
  "Learner's Learning Activity Time (minutes)",
  "Related Plan Of Activity/action",
  "Action Required By",
  "Add to showcase",
];

/** Choices of the "Show" filter. */
const SHOW_OPTIONS = [
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
  { value: "all", label: "All" },
];

interface OwnEvidenceListProps {
  list: Pick<LearningActivityList, "activities" | "plans">;
}

/**
 * "Evidence" in the learner's own portal: their learning activities, which
 * is where their evidence is written. Pending ones show first, and each can
 * be ticked to go on the learner's showcase.
 */
export function OwnEvidenceList({ list }: OwnEvidenceListProps) {
  const { activities, plans } = list;
  const [show, setShow] = useState("pending");
  // TODO: load and save the ticked activities through the showcase API.
  const [showcasedIds, setShowcasedIds] = useState<string[]>([]);

  // An activity is pending while someone still has to act on it.
  const visible = activities.filter(
    ({ actionRequiredBy }) =>
      show === "all" || (show === "pending") === (actionRequiredBy !== null),
  );

  const rows = visible.map((activity) => {
    const plan = plans.find(({ id }) => id === activity.planId);
    const planLabel = plan ? formatWeekdayDate(plan.date) : "None";
    const action = activity.actionRequiredBy ?? ACTION_COMPLETED_LABEL;
    const isShowcased = showcasedIds.includes(activity.id);

    return {
      key: activity.id,
      cells: [
        {
          text: formatShortDate(activity.date),
          content: formatShortDate(activity.date),
        },
        { text: activity.ref, content: activity.ref },
        {
          text: activity.title,
          content: (
            <Link
              href={getLearningActivityPath(OWN_PORTFOLIO_ID, activity.ref)}
              className="text-blue-600 hover:underline"
            >
              {activity.title}
            </Link>
          ),
        },
        { text: activity.method, content: activity.method },
        {
          text: String(activity.trainerMinutes),
          content: activity.trainerMinutes,
        },
        {
          text: String(activity.learnerMinutes),
          content: activity.learnerMinutes,
        },
        {
          text: planLabel,
          content: plan ? (
            <Link
              href={getPlanPath(OWN_PORTFOLIO_ID, plan.id)}
              className="text-blue-600 hover:underline"
            >
              {planLabel}
            </Link>
          ) : (
            planLabel
          ),
        },
        { text: action, content: action },
        {
          text: isShowcased ? "Yes" : "No",
          content: (
            <input
              type="checkbox"
              aria-label={`Add ${activity.ref} to showcase`}
              checked={isShowcased}
              onChange={() =>
                setShowcasedIds(toggleId(showcasedIds, activity.id))
              }
              className="size-4 accent-neutral-900"
            />
          ),
        },
      ],
    };
  });

  return (
    <div className="space-y-4">
      <h1 className="sr-only">Evidence</h1>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-neutral-100 px-3 py-2">
        <InlineSelect
          label="Show:"
          value={show}
          onChange={setShow}
          options={SHOW_OPTIONS}
        />
        {/* TODO: the page that starts a new learning activity is not designed yet. */}
        <Link
          href={getLearningActivityPath(OWN_PORTFOLIO_ID, "new")}
          className={smallButtonClass}
        >
          Create Learning Activity
          <Plus className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      <ReportTable headers={HEADERS} rows={rows} />
    </div>
  );
}
