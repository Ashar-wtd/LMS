"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ActivityTracker } from "@/components/trainer/learning-support/activity-tracker";
import { PlanAttachments } from "@/components/trainer/visits/plan-attachments";
import {
  primaryButtonClass,
  secondaryButtonClass,
} from "@/components/ui/button-styles";
import { Panel } from "@/components/ui/panel";
import {
  LEARNER_CONFIRMATION,
  REVIEW_FREQUENCY_LABELS,
  TUTOR_CONFIRMATIONS,
} from "@/config/learning-support";
import type {
  LearningSupportData,
  LearningSupportForm as FormValues,
  ReviewFrequency,
  TutorConfirmation,
} from "@/types/learning-support";

const textBoxClass =
  "mt-2 block w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-neutral-900";

interface LearningSupportFormProps {
  data: LearningSupportData;
  /** Where "Cancel" goes: the Forms tab of the learner's portfolio. */
  cancelHref: string;
}

/**
 * "5.Learning Support Form": the support plan's documents, how often it is
 * reviewed, the monthly review with its activity tracker, and the two
 * confirmations.
 * TODO: nothing here is sent to a server yet. `handleSave` is where the form
 * and its files should go to the API.
 */
export function LearningSupportForm({
  data,
  cancelHref,
}: LearningSupportFormProps) {
  const changesId = useId();
  const reasonId = useId();
  const [form, setForm] = useState(data.form);
  const [files, setFiles] = useState<File[]>([]);
  const [message, setMessage] = useState("");

  function update(changes: Partial<FormValues>) {
    setForm((current) => ({ ...current, ...changes }));
    setMessage("");
  }

  function handleSave() {
    if (!form.reviewFrequency) {
      setMessage(
        "Choose how often the support plan will be reviewed, in section 2.",
      );
      return;
    }
    if (!form.tutorConfirmation) {
      setMessage(
        "Tick statement a) or b) in section 4, Tutor Confirmation of the plan.",
      );
      return;
    }
    setMessage(
      "The form was not saved. Saving is not connected to a server yet.",
    );
  }

  return (
    <div className="space-y-4">
      <Panel title="1) Learning Support Documents">
        <PlanAttachments
          files={files}
          onChange={setFiles}
          emptyText="Please Attach Learning Support Plan"
        />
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
        <fieldset className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <legend className="sr-only">How often the plan is reviewed</legend>
          {(Object.keys(REVIEW_FREQUENCY_LABELS) as ReviewFrequency[]).map(
            (reviewFrequency) => (
              <label
                key={reviewFrequency}
                className="flex items-center gap-2 text-xs text-neutral-900"
              >
                <input
                  type="radio"
                  name="review-frequency"
                  checked={form.reviewFrequency === reviewFrequency}
                  onChange={() => update({ reviewFrequency })}
                  className="size-4 accent-neutral-900"
                />
                {REVIEW_FREQUENCY_LABELS[reviewFrequency]}
              </label>
            ),
          )}
        </fieldset>
      </Panel>

      <Panel title="3) Monthly Support Review">
        <div className="space-y-4">
          <div>
            <label htmlFor={changesId} className="text-sm text-neutral-900">
              Have there been any changes to the plan?
            </label>
            <input
              id={changesId}
              type="text"
              value={form.planChanges}
              onChange={(event) => update({ planChanges: event.target.value })}
              className={textBoxClass}
            />
          </div>

          <div>
            <p className="text-xs text-neutral-900">
              Additional Learning Support given to learners must be logged below
              on the Activity Tracker
            </p>
            <p className="text-xs text-neutral-900">
              To use the tracker, click “Add tracker” to add a new entry
            </p>
            <h3 className="mb-2 mt-2 text-sm text-neutral-900">
              Activity Tracker
            </h3>
            <ActivityTracker
              entries={form.entries}
              learningAimStatuses={data.learningAimStatuses}
              newEntryDate={data.newEntryDate}
              onChange={(entries) => update({ entries })}
            />
          </div>

          <div>
            <label htmlFor={reasonId} className="text-sm text-neutral-900">
              Reason for stopping support
            </label>
            <textarea
              id={reasonId}
              rows={2}
              value={form.reasonForStopping}
              onChange={(event) =>
                update({ reasonForStopping: event.target.value })
              }
              className={`${textBoxClass} resize-y`}
            />
          </div>
        </div>
      </Panel>

      <Panel title="4) Tutor Confirmation of the plan">
        <fieldset className="space-y-4">
          <legend className="sr-only">
            Choose the one statement that applies
          </legend>
          {(Object.keys(TUTOR_CONFIRMATIONS) as TutorConfirmation[]).map(
            (tutorConfirmation) => {
              const textId = `tutor-${tutorConfirmation}`;

              return (
                <div key={tutorConfirmation}>
                  <label className="flex items-center gap-2 text-xs text-neutral-900">
                    <input
                      type="radio"
                      name="tutor-confirmation"
                      checked={form.tutorConfirmation === tutorConfirmation}
                      onChange={() => update({ tutorConfirmation })}
                      aria-describedby={textId}
                      className="size-4 accent-neutral-900"
                    />
                    Check
                  </label>
                  <p
                    id={textId}
                    className="mt-2 text-sm leading-relaxed text-neutral-900"
                  >
                    {TUTOR_CONFIRMATIONS[tutorConfirmation]}
                  </p>
                </div>
              );
            },
          )}
        </fieldset>
      </Panel>

      <Panel title="5) Learner confirmation of the plan">
        <label className="flex items-center gap-2 text-xs text-neutral-900">
          <input
            type="checkbox"
            checked={form.isConfirmedByLearner}
            // Only the learner can give this confirmation.
            disabled
            aria-describedby="learner-confirmation"
            className="size-4 accent-neutral-900"
          />
          Check
          <span className="text-neutral-500">(ticked by the learner)</span>
        </label>
        <p
          id="learner-confirmation"
          className="mt-2 text-sm leading-relaxed text-neutral-900"
        >
          {LEARNER_CONFIRMATION}
        </p>
      </Panel>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleSave}
          className={primaryButtonClass}
        >
          Save
        </button>
        <Link href={cancelHref} className={secondaryButtonClass}>
          Cancel
        </Link>
      </div>
      <p role="status" className="text-center text-xs text-red-600">
        {message}
      </p>
    </div>
  );
}
