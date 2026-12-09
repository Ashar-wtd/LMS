"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  CriteriaTable,
  ProgressKey,
} from "@/components/trainer/progress/gap-criteria";
import {
  smallButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { DetailField } from "@/components/ui/detail-field";
import { InlineSelect } from "@/components/ui/inline-select";
import { LongTextField } from "@/components/ui/long-text-field";
import { getProgressDetailPath } from "@/config/learner-portfolio";
import { cn } from "@/lib/cn";
import { getLocalIsoNow } from "@/lib/date";
import { formatDateTime } from "@/lib/format";
import type { UnitComment, UnitProgressDetail } from "@/types/progress";

/** The tab that is always first. The others are the ids of the unit's outcomes. */
const SUMMARY_TAB = "summary";

interface ProgressUnitDetailsProps {
  learnerId: string;
  unit: UnitProgressDetail;
}

/**
 * Progress Unit Details: a summary tab with the unit's outcomes and comments,
 * then a tab of criteria for each outcome.
 * TODO: a comment that is sent only shows in the browser. `handleSend` is
 * where it should go to the API.
 */
export function ProgressUnitDetails({
  learnerId,
  unit,
}: ProgressUnitDetailsProps) {
  const router = useRouter();
  const [tab, setTab] = useState(SUMMARY_TAB);
  const [comments, setComments] = useState(unit.comments);
  const [draft, setDraft] = useState("");

  const tabs = [
    { id: SUMMARY_TAB, label: `${unit.code} Unit Summary` },
    ...unit.outcomes.map(({ id, title }) => ({ id, label: title })),
  ];
  const outcome = unit.outcomes.find(({ id }) => id === tab);

  function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const text = draft.trim();
    if (!text) return;

    setComments([
      ...comments,
      {
        id: crypto.randomUUID(),
        from: unit.senderName,
        to: unit.recipientName,
        sentAt: getLocalIsoNow().slice(0, 16),
        isRead: false,
        text,
      },
    ]);
    setDraft("");
  }

  return (
    <section className="rounded-lg border border-neutral-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-t-lg bg-neutral-100 px-4 py-2.5">
        <InlineSelect
          label="Unit:"
          value={unit.id}
          // Each unit of the learning aim has its own page.
          onChange={(id) => router.push(getProgressDetailPath(learnerId, id))}
          options={unit.aimUnits.map(({ id, number }) => ({
            value: id,
            label: String(number),
          }))}
        />
        {unit.isSigned ? (
          <p className="text-xs text-green-700">
            This plan of activity/action has already been signed.
          </p>
        ) : (
          !unit.hasQualityAssurer && (
            <p className="text-xs text-red-600">
              This Unit cannot be signed off until an Internal Quality Assurer
              has been assigned to this learner for this learning aim!
            </p>
          )
        )}
      </div>

      <div className="space-y-4 p-4">
        <div
          role="tablist"
          aria-label="Parts of the unit"
          className="flex flex-wrap gap-2"
        >
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={tab === id}
              aria-controls="unit-tab-panel"
              onClick={() => setTab(id)}
              className={cn(
                "rounded-md border px-2.5 py-1 text-xs",
                tab === id
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-200 bg-white text-neutral-900 hover:bg-neutral-100",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id="unit-tab-panel"
          aria-labelledby={`tab-${tab}`}
          className="space-y-4"
        >
          {outcome ? (
            <>
              <h2 className="text-sm font-semibold text-neutral-900">
                Progress Key
              </h2>
              <ProgressKey />
              <CriteriaTable criteria={outcome.criteria} />
            </>
          ) : (
            <>
              <dl className="grid gap-4 sm:grid-cols-3">
                <DetailField label="Learner Name">
                  {unit.learnerName}
                </DetailField>
                <DetailField label="Learning Aim">{unit.aimName}</DetailField>
                <DetailField label="Awarding Body Reg.">
                  {unit.awardingBodyRegistration}
                </DetailField>
              </dl>

              <SummarySection title={`[${unit.code}] ${unit.title}`}>
                <ul className="space-y-1.5">
                  {unit.outcomes.map(
                    ({ id, number, title, progressPercent }) => (
                      <li key={id}>
                        <span className="font-medium">
                          [{number}] {title}
                        </span>
                        <span className="ml-3">
                          Progress: {progressPercent}%
                        </span>
                      </li>
                    ),
                  )}
                </ul>
              </SummarySection>

              <SummarySection title="Related Learning Activities">
                <p>
                  NB. Secondary methods are encapsulated with square brackets,
                  e.g. [OB1]
                </p>
                {unit.relatedActivities.length === 0 ? (
                  <p>
                    There are no related learning activities for this Unit -
                    pending learning activities are not included in your
                    portfolio.
                  </p>
                ) : (
                  <ul className="mt-1 space-y-1">
                    {unit.relatedActivities.map((activity) => (
                      <li key={activity}>{activity}</li>
                    ))}
                  </ul>
                )}
              </SummarySection>

              <SummarySection title="Attachments">
                {unit.attachments.length === 0 ? (
                  <p className="text-neutral-500">Nothing is attached</p>
                ) : (
                  <ul className="space-y-1">
                    {unit.attachments.map((name) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                )}
              </SummarySection>

              <SummarySection title="Feedback & Comments">
                {comments.length === 0 ? (
                  <p className="text-neutral-500">No comments yet.</p>
                ) : (
                  <ul className="space-y-3">
                    {comments.map((comment) => (
                      <CommentItem key={comment.id} comment={comment} />
                    ))}
                  </ul>
                )}
              </SummarySection>

              <form onSubmit={handleSend} className="space-y-3">
                <LongTextField
                  label="Write a comment"
                  hideLabel
                  name="comment"
                  rows={4}
                  value={draft}
                  onChange={setDraft}
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={!draft.trim()}
                    className={`${smallButtonClass} disabled:opacity-40`}
                  >
                    Send
                  </button>
                  <Link
                    href={getProgressDetailPath(learnerId)}
                    className={smallSecondaryButtonClass}
                  >
                    Cancel
                  </Link>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function SummarySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-sm font-semibold text-neutral-900">{title}</h2>
      <div className="mt-1.5 text-xs text-neutral-900">{children}</div>
    </section>
  );
}

function CommentItem({ comment }: { comment: UnitComment }) {
  return (
    <li>
      <p>
        From: {comment.from} on {formatDateTime(comment.sentAt)} To:{" "}
        {comment.to} {comment.isRead ? "Read" : "Unread"}
      </p>
      <p className="mt-1.5 whitespace-pre-line text-neutral-500">
        {comment.text}
      </p>
    </li>
  );
}
