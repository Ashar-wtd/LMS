import Link from "next/link";
import type { ReactNode } from "react";
import { smallButtonClass } from "@/components/ui/button-styles";
import { Panel } from "@/components/ui/panel";
import {
  LEARNER_CONFIRMATION,
  REVIEW_FREQUENCY_LABELS,
  TUTOR_CONFIRMATIONS,
} from "@/config/learning-support";
import { formatShortDate } from "@/lib/format";
import type {
  LearningSupportForm,
  ReviewFrequency,
  TutorConfirmation,
} from "@/types/learning-support";

/** How a tick box reads when it can only be looked at. */
function formatTick(isTicked: boolean): string {
  return isTicked ? "Yes/True" : "No/False";
}

interface LearningSupportSummaryProps {
  form: LearningSupportForm;
  /** Where "Cancel" goes: the Forms tab of the dashboard. */
  cancelHref: string;
}

/**
 * "5.Learning Support Form" as the learner sees it: every answer shown in a
 * box, with nothing to change. The trainer fills the form in.
 */
export function LearningSupportSummary({
  form,
  cancelHref,
}: LearningSupportSummaryProps) {
  return (
    <div className="space-y-4">
      <Panel title="1) Learning Support Documents">
        {/* TODO: list the attached documents once the API returns them. */}
        <p className="text-xs text-neutral-500">
          Nothing is attached. Please Attach Learning Support Plan
        </p>
      </Panel>

      <Panel title="2) When will the support plan be reviewed?">
        <div className="space-y-0.5 text-xs text-neutral-900">
          <p>Regular Learning Support reviews to take place with the learner</p>
          <p>
            Normal expectation would be to update the learning support plan on a
            monthly basis if support is being provided.
          </p>
          <p>
            If a learner refuses additional Learning Support then the plan will
            need to be reviewed every three months to take into account any
            changes in the learner’s circumstances.
          </p>
        </div>
        <dl className="mt-3 space-y-3">
          {(Object.keys(REVIEW_FREQUENCY_LABELS) as ReviewFrequency[]).map(
            (frequency) => (
              <Answer
                key={frequency}
                label={REVIEW_FREQUENCY_LABELS[frequency]}
              >
                {formatTick(form.reviewFrequency === frequency)}
              </Answer>
            ),
          )}
        </dl>
      </Panel>

      <Panel title="3) Monthly Support Review">
        <dl className="space-y-3">
          <Answer label="Have there been any changes to the plan?">
            {form.planChanges}
          </Answer>
          <Answer
            label="Activity Tracker"
            note="Additional Learning Support given to learners is logged below on the Activity Tracker"
          >
            {form.entries.length > 0 && (
              <ul className="space-y-1">
                {form.entries.map((entry) => (
                  <li key={entry.id}>
                    {formatShortDate(entry.dateOfSupport)}: {entry.review}
                    {entry.learningAimStatus && ` (${entry.learningAimStatus})`}
                  </li>
                ))}
              </ul>
            )}
          </Answer>
          <Answer label="Reason for stopping support">
            {form.reasonForStopping}
          </Answer>
        </dl>
      </Panel>

      <Panel title="4) Tutor Confirmation of the plan">
        <dl className="space-y-3">
          {(Object.keys(TUTOR_CONFIRMATIONS) as TutorConfirmation[]).map(
            (confirmation) => (
              <Answer
                key={confirmation}
                label={TUTOR_CONFIRMATIONS[confirmation]}
              >
                {formatTick(form.tutorConfirmation === confirmation)}
              </Answer>
            ),
          )}
        </dl>
      </Panel>

      <Panel title="5) Learner confirmation of the plan">
        <dl>
          <Answer label={LEARNER_CONFIRMATION}>
            {formatTick(form.isConfirmedByLearner)}
          </Answer>
        </dl>
      </Panel>

      <div className="flex justify-center">
        <Link href={cancelHref} className={smallButtonClass}>
          Cancel
        </Link>
      </div>
    </div>
  );
}

interface AnswerProps {
  /** The question, or the statement the answer is about. */
  label: string;
  /** Small print shown above the label. */
  note?: string;
  /** The answer. The box is left empty when there is none. */
  children: ReactNode;
}

/** A question with its answer in a box underneath. */
function Answer({ label, note, children }: AnswerProps) {
  return (
    <div>
      {note && <p className="mb-2 text-xs text-neutral-900">{note}</p>}
      <dt className="text-sm leading-relaxed text-neutral-900">{label}</dt>
      <dd className="mt-2 min-h-9 rounded-lg border border-neutral-300 px-3 py-2 text-xs text-neutral-900">
        {children}
      </dd>
    </div>
  );
}
