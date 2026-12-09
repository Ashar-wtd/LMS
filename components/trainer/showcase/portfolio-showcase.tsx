"use client";

import Link from "next/link";
import { useState } from "react";
import { PopUpTable } from "@/components/trainer/portfolio/pop-up-table";
import { Panel } from "@/components/ui/panel";
import { PillButton } from "@/components/ui/pill-button";
import { getLearningActivityPath } from "@/config/learner-portfolio";
import { formatDateTime, formatShortDate } from "@/lib/format";
import { toggleId } from "@/lib/criteria-tree";
import type { ShowcaseActivity } from "@/types/showcase";

const HEADERS = [
  "Ref",
  "Assessment Date",
  "Title",
  "Method",
  "Date Trainer Signed",
  "Date Learner Signed",
  "Evidence Size (Mb)",
  "Action",
];

interface PortfolioShowcaseProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
  activities: ShowcaseActivity[];
}

/**
 * "Portfolio Showcase": the learning activities that can be downloaded, each
 * with a button that requests its download and one that cancels the request.
 * TODO: nothing is sent to a server yet. `handleToggle` is where a request
 * should be made or cancelled through the API.
 */
export function PortfolioShowcase({
  learnerId,
  activities,
}: PortfolioShowcaseProps) {
  const [requestedIds, setRequestedIds] = useState(() =>
    activities.filter((a) => a.hasPendingRequest).map((a) => a.id),
  );
  const [message, setMessage] = useState("");

  function handleToggle(activity: ShowcaseActivity) {
    const wasRequested = requestedIds.includes(activity.id);

    setRequestedIds(toggleId(requestedIds, activity.id));
    setMessage(
      wasRequested
        ? `The request for “${activity.title}” is shown as cancelled. Nothing was sent, because downloads are not connected to a server yet.`
        : `The download of “${activity.title}” is shown as requested. Nothing was sent and no email will arrive, because downloads are not connected to a server yet.`,
    );
  }

  return (
    <div className="space-y-4 text-sm text-neutral-900">
      <Panel
        title="Portfolio Showcase"
        action={
          <p>This feature allows you to download your portfolio showcase.</p>
        }
      >
        <ol className="list-decimal pl-5">
          <li>
            Decide which learning activities to include in your portfolio
            showcase. You can right click and open in a new window to preview
            the learning activity.
          </li>
        </ol>

        <div className="mt-3">
          <PopUpTable
            headers={HEADERS}
            emptyText="There are no signed learning activities to download yet"
            rows={activities.map((activity) => {
              const isRequested = requestedIds.includes(activity.id);

              return {
                key: activity.id,
                cells: [
                  activity.ref,
                  formatShortDate(activity.assessmentDate),
                  <Link
                    key="title"
                    href={getLearningActivityPath(learnerId, activity.ref)}
                    className="text-blue-600 hover:underline"
                  >
                    {activity.title}
                  </Link>,
                  activity.method,
                  formatDateTime(activity.trainerSignedAt),
                  formatDateTime(activity.learnerSignedAt),
                  activity.evidenceSizeMb.toFixed(2),
                  <div key="action" className="flex justify-center gap-1.5">
                    <PillButton
                      disabled={isRequested}
                      aria-label={`Download ${activity.title}`}
                      onClick={() => handleToggle(activity)}
                    >
                      Download
                    </PillButton>
                    <PillButton
                      disabled={!isRequested}
                      aria-label={`Cancel request for ${activity.title}`}
                      onClick={() => handleToggle(activity)}
                    >
                      Cancel request
                    </PillButton>
                  </div>,
                ],
              };
            })}
          />
        </div>
        <p role="status" className="mt-3 text-xs text-red-600 empty:hidden">
          {message}
        </p>
      </Panel>

      <ol start={2} className="list-decimal space-y-3 pl-5">
        <li>
          Click the &apos;Download&apos; button above to request a download. The
          request will be put in a queue and an email will be sent to you when
          the portfolio is ready for download. This could take up to 12 business
          hours to process during peak usage times.
        </li>
        <li>
          When the portfolio showcase is ready to download, the &apos;Download
          ZIP File&apos; button will appear above. Click the button to download
          the ZIP file within 7 days. After this time, it will be deleted and a
          new request will have to be made.
        </li>
        <li>
          Once downloaded, locate the ZIP file and extract it before viewing the
          contents. Do not attempt to open any of the files directly from the
          ZIP file. Please consult your operating system (e.g. Windows)
          documentation or third-party software instructions for extracting ZIP
          files.
        </li>
      </ol>
    </div>
  );
}
