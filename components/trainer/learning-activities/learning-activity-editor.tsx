"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, FileText } from "lucide-react";
import { CommentList } from "@/components/trainer/comments/comment-list";
import { CriteriaSummary } from "@/components/trainer/templates/criteria-summary";
import { PlanAttachments } from "@/components/trainer/visits/plan-attachments";
import { PlanSectionNav } from "@/components/trainer/visits/plan-section-nav";
import { BackLink } from "@/components/ui/back-link";
import {
  smallButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { CheckboxGroup } from "@/components/ui/checkbox-group";
import { DetailField } from "@/components/ui/detail-field";
import { FilledField, filledControlClass } from "@/components/ui/filled-field";
import { FormattingToolbar } from "@/components/ui/formatting-toolbar";
import { LongTextField } from "@/components/ui/long-text-field";
import { Panel } from "@/components/ui/panel";
import { SignatureField } from "@/components/ui/signature-field";
import {
  getLearnerUnitPath,
  getLearningActivityPath,
  getPanelPath,
  getPlanPath,
  isOwnPortfolio,
} from "@/config/learner-portfolio";
import { getLocalIsoNow } from "@/lib/date";
import type {
  ActivityTimesheet,
  LearningActivityDetail,
} from "@/types/learning-activities";
import type { TemplateResource } from "@/types/templates";
import type { PlanComment } from "@/types/visits";

/** The four sections "Information & Options" switches between. */
const SECTIONS = {
  evidence: "Evidence",
  feedback: "Feedback & Comments",
  timesheet: "Timesheet",
  signatures: "Declaration & Signatures",
};

type Section = keyof typeof SECTIONS;

const NOT_SAVED =
  "The learning activity was not saved. Saving is not connected to a server yet.";

interface LearningActivityEditorProps {
  learnerId: string;
  activity: LearningActivityDetail;
}

/**
 * One learning activity: its overview, and four sections for the evidence,
 * the comments, the time spent and the signatures. A completed activity is
 * read-only, apart from sending comments.
 * TODO: nothing here is sent to a server yet. `handleSave` and `handleSend`
 * are where the activity and its comments should go to the API.
 */
export function LearningActivityEditor({
  learnerId,
  activity,
}: LearningActivityEditorProps) {
  const [title, setTitle] = useState(activity.title);
  const [primaryMethod, setPrimaryMethod] = useState(activity.primaryMethod);
  const [date, setDate] = useState(activity.date);
  const [secondaryMethods, setSecondaryMethods] = useState(
    activity.secondaryMethods,
  );
  const [section, setSection] = useState<Section>("evidence");
  const [evidence, setEvidence] = useState(activity.evidence);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [comments, setComments] = useState(activity.comments);
  const [commentDraft, setCommentDraft] = useState("");
  const [commentFiles, setCommentFiles] = useState<File[]>([]);
  const [timesheet, setTimesheet] = useState(activity.timesheet);
  const [signedIds, setSignedIds] = useState(() =>
    activity.signatories.filter((s) => s.isSigned).map((s) => s.id),
  );
  const [message, setMessage] = useState("");

  const isReadOnly = activity.isCompleted;
  // The learner has no page listing their activities. They come from, and go
  // back to, the pop-up on their dashboard.
  const isOwn = isOwnPortfolio(learnerId);
  const listHref = isOwn
    ? getPanelPath(learnerId, "learningActivities")
    : getLearningActivityPath(learnerId);
  const trainer = { name: activity.trainerName, role: "Trainer" };
  const learner = { name: activity.learnerName, role: "Learner" };
  // Whoever is signed in writes to the other one.
  const [sender, recipient] = isOwn ? [learner, trainer] : [trainer, learner];

  function selectSection(next: Section) {
    setSection(next);
    setMessage("");
  }

  function updateTimesheet(changes: Partial<ActivityTimesheet>) {
    setTimesheet((current) => ({ ...current, ...changes }));
  }

  function handleSave() {
    if (!title.trim()) {
      setMessage("Give the learning activity a title.");
      return;
    }
    // TODO: once saving works, "Save & Quit" should also go back to the list.
    setMessage(NOT_SAVED);
  }

  function handleSend() {
    const text = commentDraft.trim();
    if (!text) {
      setMessage("Write a comment before sending.");
      return;
    }

    const comment: PlanComment = {
      id: String(comments.length + 1),
      fromName: sender.name,
      fromRole: sender.role,
      toName: recipient.name,
      toRole: recipient.role,
      sentAt: getLocalIsoNow(),
      isRead: false,
      text,
      attachmentNames: commentFiles.map((file) => file.name),
    };
    setComments([...comments, comment]);
    setCommentDraft("");
    setCommentFiles([]);
    setMessage(
      "The comment is listed here only. Sending is not connected to a server yet.",
    );
  }

  const cancelLink = (
    <Link href={listHref} className={smallSecondaryButtonClass}>
      Cancel
    </Link>
  );
  const saveButtons = (
    <>
      <button type="button" onClick={handleSave} className={smallButtonClass}>
        Save & Quit
      </button>
      <button type="button" onClick={handleSave} className={smallButtonClass}>
        Save
      </button>
      {cancelLink}
    </>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink href={listHref} label="Back to learning activities" />
        <h1 className="text-xl font-bold text-neutral-900">{activity.ref}</h1>
      </div>

      <Panel
        title={isReadOnly ? "Learning Activity" : "Task Overview"}
        afterTitle={
          !isReadOnly && (
            <p className="rounded bg-red-50 px-2 py-0.5 text-xs text-red-700">
              This learning activity is assigned by your trainer so you can only
              send feedback and comments
            </p>
          )
        }
        action={
          activity.planId && (
            <Link
              href={getPlanPath(learnerId, activity.planId)}
              className={smallButtonClass}
            >
              View Plan Of Activity/action
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          )
        }
      >
        <div className="space-y-4">
          {activity.plannedAssessment && (
            <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <DetailField label="Details of Planned Assessment">
                {activity.plannedAssessment}
              </DetailField>
              <DetailField label="Learning Resources:">
                {activity.resources.length === 0 ? (
                  "None"
                ) : (
                  <ul className="space-y-1">
                    {activity.resources.map((resource) => (
                      <li key={resource.url}>
                        <a
                          href={resource.url}
                          className="inline-flex items-center gap-1.5 text-neutral-900 underline underline-offset-2"
                        >
                          <FileText className="size-3.5" aria-hidden="true" />
                          {resource.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </DetailField>
            </dl>
          )}

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
            <FilledField label="Title" className="lg:col-span-5">
              <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                readOnly={isReadOnly}
                className={filledControlClass}
              />
            </FilledField>
            <FilledField label="Primary Method:" className="lg:col-span-3">
              <select
                value={primaryMethod}
                onChange={(event) => setPrimaryMethod(event.target.value)}
                disabled={isReadOnly}
                className={`${filledControlClass} disabled:opacity-100`}
              >
                {activity.methodOptions.map((method) => (
                  <option key={method}>{method}</option>
                ))}
              </select>
            </FilledField>
            <FilledField label="Date" className="lg:col-span-2">
              <input
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                readOnly={isReadOnly}
                className={filledControlClass}
              />
            </FilledField>
            <FilledField label="Reference" className="lg:col-span-2">
              <input
                type="text"
                value={activity.ref}
                readOnly
                className={filledControlClass}
              />
            </FilledField>
          </div>

          <div className="rounded-lg border border-neutral-200 p-3">
            <CheckboxGroup
              legend="Secondary Methods"
              options={activity.methodOptions}
              selected={secondaryMethods}
              // Without a change handler the boxes are shown read-only.
              onChange={isReadOnly ? undefined : setSecondaryMethods}
            />
          </div>

          <div className="rounded-lg border border-neutral-200 p-3">
            <CriteriaSummary
              criteria={activity.criteria}
              tags={activity.criteriaTags}
              href={getLearnerUnitPath(learnerId, activity.unitId)}
            />
          </div>
        </div>
      </Panel>

      <div className="grid items-start gap-4 lg:grid-cols-[16rem_1fr]">
        <PlanSectionNav
          label="Sections of the learning activity"
          sections={SECTIONS}
          current={section}
          onSelect={selectSection}
        />

        <Panel title={SECTIONS[section]}>
          <div className="space-y-3">
            {section === "evidence" && (
              <>
                {isReadOnly ? (
                  // The same grey box as the text box it was typed into.
                  <div className="rounded-lg border border-neutral-200 bg-neutral-100 px-4 py-3">
                    <p className="min-h-16 whitespace-pre-wrap text-sm text-neutral-900">
                      {evidence || "No evidence was written."}
                    </p>
                    <div className="mt-3">
                      <FormattingToolbar />
                    </div>
                  </div>
                ) : (
                  <LongTextField
                    label={SECTIONS.evidence}
                    hideLabel
                    name="evidence"
                    value={evidence}
                    onChange={setEvidence}
                  />
                )}
                <ResourceList files={activity.evidenceFiles} />
                {!isReadOnly && (
                  <PlanAttachments
                    files={attachments}
                    onChange={setAttachments}
                    emptyText={
                      activity.evidenceFiles.length === 0
                        ? "No evidence is attached"
                        : ""
                    }
                  />
                )}
                {isReadOnly && activity.evidenceFiles.length === 0 && (
                  <p className="text-xs text-neutral-500">
                    No evidence is attached
                  </p>
                )}
              </>
            )}

            {section === "feedback" && (
              <>
                <CommentList comments={comments} />
                <LongTextField
                  label="New comment"
                  hideLabel
                  name="comment"
                  value={commentDraft}
                  onChange={setCommentDraft}
                />
                <PlanAttachments
                  files={commentFiles}
                  onChange={setCommentFiles}
                  emptyText=""
                />
              </>
            )}

            {section === "timesheet" && (
              <fieldset
                // A disabled fieldset switches off every control inside it.
                disabled={isReadOnly}
                className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6"
              >
                <legend className="sr-only">Time spent on the activity</legend>
                <FilledField label="Start Date:" className="lg:col-span-3">
                  <input
                    type="date"
                    value={timesheet.startDate}
                    onChange={(event) =>
                      updateTimesheet({ startDate: event.target.value })
                    }
                    className={filledControlClass}
                  />
                </FilledField>
                <FilledField label="Start Time:" className="lg:col-span-3">
                  <input
                    type="time"
                    value={timesheet.startTime}
                    onChange={(event) =>
                      updateTimesheet({ startTime: event.target.value })
                    }
                    className={filledControlClass}
                  />
                </FilledField>
                <MinutesField
                  label="Trainer Time:"
                  value={timesheet.trainerMinutes}
                  onChange={(trainerMinutes) =>
                    updateTimesheet({ trainerMinutes })
                  }
                />
                <MinutesField
                  label="Learner Time:"
                  value={timesheet.learnerMinutes}
                  onChange={(learnerMinutes) =>
                    updateTimesheet({ learnerMinutes })
                  }
                />
                <FilledField label="Activity type" className="lg:col-span-2">
                  <span className="mt-1 flex items-center gap-2 text-sm text-neutral-900">
                    <input
                      type="checkbox"
                      checked={timesheet.isOffTheJob}
                      onChange={(event) =>
                        updateTimesheet({ isOffTheJob: event.target.checked })
                      }
                      className="size-4 accent-neutral-900"
                    />
                    Off the job
                  </span>
                </FilledField>
              </fieldset>
            )}

            {section === "signatures" && (
              <>
                <p className="text-xs font-medium text-neutral-900">
                  Only sign here when you have finished with this learning
                  activity and wish to send it to the next person.
                </p>
                {activity.signatories.map((signatory) => (
                  <SignatureField
                    key={signatory.id}
                    signature={signatory}
                    name={`signed-${signatory.id}`}
                    disabled={isReadOnly || !signatory.canSign}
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
              </>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2">
              <p role="status" className="mr-auto text-xs text-red-600">
                {message}
              </p>
              {section === "feedback" ? (
                <>
                  <button
                    type="button"
                    onClick={handleSend}
                    className={smallButtonClass}
                  >
                    Send
                  </button>
                  {cancelLink}
                </>
              ) : isReadOnly ? (
                // The design gives the completed evidence a black "Cancel".
                section === "evidence" ? (
                  <Link href={listHref} className={smallButtonClass}>
                    Cancel
                  </Link>
                ) : (
                  cancelLink
                )
              ) : (
                saveButtons
              )}
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}

interface MinutesFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

/** A grey box for a whole number of minutes. */
function MinutesField({ label, value, onChange }: MinutesFieldProps) {
  return (
    <FilledField label={label} className="lg:col-span-2">
      <span className="mt-1 flex items-center gap-2 text-sm text-neutral-900">
        <input
          type="number"
          min={0}
          step={1}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="00"
          className="w-14 rounded border border-neutral-300 bg-white px-1.5 py-0.5 text-sm outline-none focus:border-neutral-900"
        />
        Minutes
      </span>
    </FilledField>
  );
}

/** Links to files that are already saved. Shows nothing when there are none. */
function ResourceList({ files }: { files: TemplateResource[] }) {
  if (files.length === 0) return null;

  return (
    <ul className="space-y-1 text-xs">
      {files.map((file) => (
        <li key={file.url}>
          <a
            href={file.url}
            className="inline-flex items-center gap-1.5 text-neutral-900 underline underline-offset-2"
          >
            <FileText className="size-3.5" aria-hidden="true" />
            {file.name}
          </a>
        </li>
      ))}
    </ul>
  );
}
