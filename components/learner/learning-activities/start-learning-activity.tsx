"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ActivityBasics,
  type ActivityBasicsValue,
} from "@/components/trainer/learning-activities/activity-basics";
import { LearningActivityEditor } from "@/components/trainer/learning-activities/learning-activity-editor";
import {
  smallButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { Panel } from "@/components/ui/panel";
import {
  OWN_EVIDENCE_PATH,
  OWN_PORTFOLIO_ID,
} from "@/config/learner-portfolio";
import type {
  EvidenceRecording,
  LearningActivityDetail,
} from "@/types/learning-activities";

/** The two ways the evidence can be recorded, in the order the question lists them. */
const RECORDING_LABELS: Record<EvidenceRecording, string> = {
  holistic: "Holistically against multiple criteria",
  separate: "Separately against individual criteria",
};

interface StartLearningActivityProps {
  /** The activity as it is before anything is filled in, with its options. */
  blank: LearningActivityDetail;
}

/**
 * "Start New Learning Activity": the learner chooses a method, a date, a
 * title and how the evidence will be recorded. "Start" then opens the
 * activity itself, on the same page.
 * TODO: "Start" should create the activity through the API and go to the
 * page of the reference the server gives back.
 */
export function StartLearningActivity({ blank }: StartLearningActivityProps) {
  const [basics, setBasics] = useState<ActivityBasicsValue>({
    primaryMethod: "",
    date: "",
    title: "",
  });
  const [recording, setRecording] = useState<EvidenceRecording | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  if (hasStarted && blank.selfStarted) {
    return (
      <LearningActivityEditor
        learnerId={OWN_PORTFOLIO_ID}
        activity={{
          ...blank,
          ...basics,
          title: basics.title.trim(),
          selfStarted: { ...blank.selfStarted, evidenceRecording: recording },
        }}
      />
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!basics.primaryMethod) return setError("Select a primary method.");
    if (!basics.date) return setError("Pick a date.");
    if (!basics.title.trim()) return setError("Give the activity a title.");
    if (!recording)
      return setError("Choose how the evidence will be recorded.");

    setHasStarted(true);
  }

  return (
    <Panel title="Start New Learning Activity" headingLevel="h1">
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <ActivityBasics
          value={basics}
          onChange={(value) => {
            setBasics(value);
            setError(null);
          }}
          methodOptions={blank.methodOptions}
        />

        <fieldset className="rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2.5">
          {/* The legend is for screen readers. The same text is shown by the paragraph. */}
          <legend className="sr-only">
            How will the evidence be recorded?
          </legend>
          <p aria-hidden="true" className="text-xs text-neutral-800">
            How will the evidence be recorded?
          </p>
          <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1.5">
            {(Object.keys(RECORDING_LABELS) as EvidenceRecording[]).map(
              (option) => (
                <label
                  key={option}
                  className="flex items-center gap-1.5 text-sm text-neutral-900"
                >
                  <input
                    type="radio"
                    name="evidence-recording"
                    checked={recording === option}
                    onChange={() => {
                      setRecording(option);
                      setError(null);
                    }}
                    className="size-3.5 accent-neutral-900"
                  />
                  {RECORDING_LABELS[option]}
                </label>
              ),
            )}
          </div>
        </fieldset>

        {error && (
          <p role="alert" className="text-xs text-red-600">
            {error}
          </p>
        )}

        <div className="flex gap-2">
          <button type="submit" className={smallButtonClass}>
            Start
          </button>
          <Link href={OWN_EVIDENCE_PATH} className={smallSecondaryButtonClass}>
            Cancel
          </Link>
        </div>
      </form>
    </Panel>
  );
}
