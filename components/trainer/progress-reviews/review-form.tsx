"use client";

import Link from "next/link";
import { useState } from "react";
import { Sparkles } from "lucide-react";
import { ReviewOverview } from "@/components/trainer/progress-reviews/review-overview";
import {
  AchievementsTable,
  UnitProgressionTable,
} from "@/components/trainer/progress-reviews/review-tables";
import { PlanAttachments } from "@/components/trainer/visits/plan-attachments";
import { PlanSectionNav } from "@/components/trainer/visits/plan-section-nav";
import {
  smallButtonClass,
  smallDangerButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { LongTextField } from "@/components/ui/long-text-field";
import { Panel } from "@/components/ui/panel";
import { SignatureField } from "@/components/ui/signature-field";
import { getLocalIsoNow } from "@/lib/date";
import type { ProgressReviewDetail } from "@/types/progress-reviews";

/** Sections of the review: the text in the list, and the title of the panel it opens. */
const SECTIONS = {
  progression: "Unit Progression",
  achievements: "Achievements",
  attachments: "Attachments",
  feedback: "Feedback & comments",
  declarations: "Declarations",
};

type Section = keyof typeof SECTIONS;

const SECTION_ORDER = Object.keys(SECTIONS) as Section[];

const PANEL_TITLES: Record<Section, string> = {
  progression: "Unit Progression between progress reviews",
  achievements: "Achievements between progress reviews",
  attachments: "Attachments",
  feedback: "Feedback & Comments",
  declarations: "Declarations",
};

interface ReviewFormProps {
  review: ProgressReviewDetail;
  learnerStatuses: string[];
  /** Where "Cancel" goes: the learner's list of progress reviews. */
  cancelHref: string;
}

/**
 * "Start Progress Review": the overview, and five sections that
 * "Information & Options" switches between.
 * TODO: nothing here is sent to a server yet. `handleSave`, `handleDelete`
 * and `handleGenerateFeedback` are where the API calls belong.
 */
export function ReviewForm({
  review,
  learnerStatuses,
  cancelHref,
}: ReviewFormProps) {
  const [section, setSection] = useState<Section>("progression");
  const [actualDate, setActualDate] = useState(review.actualDate);
  const [learnerStatus, setLearnerStatus] = useState(review.learnerStatus);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [feedback, setFeedback] = useState("");
  const [signedIds, setSignedIds] = useState(() =>
    review.signatories.filter((s) => s.isSigned).map((s) => s.id),
  );
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [message, setMessage] = useState("");

  const nextSection = SECTION_ORDER[SECTION_ORDER.indexOf(section) + 1];

  function handleSave() {
    setMessage(
      "The review was not saved. Saving is not connected to a server yet.",
    );
  }

  function handleDelete() {
    setIsConfirmingDelete(false);
    setMessage(
      "The review was not deleted. Deleting is not connected to a server yet.",
    );
  }

  function handleGenerateFeedback() {
    setMessage(
      "No feedback was generated. This button is not connected to a service yet.",
    );
  }

  return (
    <div className="space-y-5">
      <ReviewOverview
        review={review}
        actualDate={actualDate}
        learnerStatus={learnerStatus}
        learnerStatuses={learnerStatuses}
        onSetToday={() => setActualDate(getLocalIsoNow().slice(0, 10))}
        onLearnerStatusChange={setLearnerStatus}
      />

      <div className="grid items-start gap-5 lg:grid-cols-[17rem_1fr]">
        <PlanSectionNav
          label="Sections of the progress review"
          sections={SECTIONS}
          current={section}
          onSelect={(next) => {
            setSection(next);
            setMessage("");
          }}
        />

        <Panel
          title={PANEL_TITLES[section]}
          afterTitle={
            section === "feedback" && (
              <button
                type="button"
                onClick={handleGenerateFeedback}
                className="inline-flex h-7 items-center gap-1.5 rounded-md bg-gradient-to-r from-teal-500 via-blue-600 to-purple-600 px-3 text-xs font-medium text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
              >
                Generate feedback
                <Sparkles className="size-3.5" aria-hidden="true" />
              </button>
            )
          }
        >
          <div className="space-y-4">
            {section === "progression" && (
              <UnitProgressionTable review={review} />
            )}
            {section === "achievements" && (
              <AchievementsTable review={review} />
            )}
            {section === "attachments" && (
              <PlanAttachments files={attachments} onChange={setAttachments} />
            )}
            {section === "feedback" && (
              <LongTextField
                label={PANEL_TITLES.feedback}
                hideLabel
                name="feedback"
                value={feedback}
                onChange={setFeedback}
              />
            )}
            {section === "declarations" && (
              <div className="space-y-3">
                {review.signatories.map((signatory) => (
                  <SignatureField
                    key={signatory.id}
                    signature={signatory}
                    name={`signed-${signatory.id}`}
                    disabled={!signatory.canSign}
                    checked={signedIds.includes(signatory.id)}
                    onChange={(isSigned) =>
                      setSignedIds((ids) =>
                        isSigned
                          ? [...ids, signatory.id]
                          : ids.filter((id) => id !== signatory.id),
                      )
                    }
                  />
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2">
              <p role="status" className="mr-auto text-xs text-red-600">
                {message}
              </p>
              {nextSection ? (
                <button
                  type="button"
                  onClick={() => {
                    setSection(nextSection);
                    setMessage("");
                  }}
                  className={smallButtonClass}
                >
                  Next
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleSave}
                    className={smallButtonClass}
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsConfirmingDelete(true)}
                    className={smallDangerButtonClass}
                  >
                    Delete
                  </button>
                </>
              )}
              <Link href={cancelHref} className={smallSecondaryButtonClass}>
                Cancel
              </Link>
            </div>
          </div>
        </Panel>
      </div>

      <ConfirmDialog
        open={isConfirmingDelete}
        title="Delete progress review"
        message="Delete this progress review? This cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setIsConfirmingDelete(false)}
      />
    </div>
  );
}
