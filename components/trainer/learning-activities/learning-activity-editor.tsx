"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, FileText } from "lucide-react";
import { JournalForm } from "@/components/learner/journals/journal-form";
import { CommentList } from "@/components/trainer/comments/comment-list";
import { SelfStartedOverview } from "@/components/trainer/learning-activities/self-started-overview";
import { SetCriteriaDialog } from "@/components/trainer/learning-activities/set-criteria-dialog";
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
  getPlanPath,
  isOwnPortfolio,
  OWN_EVIDENCE_PATH,
} from "@/config/learner-portfolio";
import { groupSelectedCriteria } from "@/lib/criteria-tree";
import { getLocalIsoNow } from "@/lib/date";
import { EMPTY_JOURNAL_DRAFT } from "@/lib/journals";
import type { JournalDraft } from "@/types/journals";
import type {
  ActivityTimesheet,
  LearningActivityDetail,
} from "@/types/learning-activities";
import type { TemplateResource } from "@/types/templates";
import type { PlanComment } from "@/types/visits";

/** Every section "Information & Options" can switch to, with its title. */
const SECTION_TITLES = {
  evidence: "Evidence",
  feedback: "Feedback & Comments",
  timesheet: "Timesheet",
  visit: "Visit",
  journal: "Learning Journals",
  signatures: "Declaration & Signatures",
};

type Section = keyof typeof SECTION_TITLES;

/** The sections of an activity a trainer set, and of one the learner started. */
const ASSIGNED_SECTIONS: Section[] = [
  "evidence",
  "feedback",
  "timesheet",
  "signatures",
];
const SELF_STARTED_SECTIONS: Section[] = [
  "evidence",
  "feedback",
  "visit",
  "journal",
  "signatures",
];

const NOT_SAVED =
  "The learning activity was not saved. Saving is not connected to a server yet.";

interface LearningActivityEditorProps {
  learnerId: string;
  activity: LearningActivityDetail;
}

/**
 * One learning activity: its overview, and sections for the evidence, the
 * comments, the time spent and the signatures. An activity the learner
 * started themselves has its own overview, where they set the criteria, and
 * a visit and a learning journal in place of the timesheet. A completed activity is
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

  const { selfStarted } = activity;
  const [criteriaIds, setCriteriaIds] = useState(
    selfStarted?.criteriaIds ?? [],
  );
  const [isCriteriaOpen, setIsCriteriaOpen] = useState(false);
  const [visit, setVisit] = useState(selfStarted?.visit);
  // The journal as last saved here, and a count that empties its form on "Cancel".
  const [journal, setJournal] = useState<JournalDraft>(EMPTY_JOURNAL_DRAFT);
  const [journalFormKey, setJournalFormKey] = useState(0);

  // "Information & Options" lists only the sections this kind of activity has.
  // The cast is for the type of the list, which names every section.
  const sections = Object.fromEntries(
    (selfStarted ? SELF_STARTED_SECTIONS : ASSIGNED_SECTIONS).map((key) => [
      key,
      SECTION_TITLES[key],
    ]),
  ) as Record<Section, string>;

  const isReadOnly = activity.isCompleted;
  // The learner's activities are listed on their "Evidence" page.
  const isOwn = isOwnPortfolio(learnerId);
  const listHref = isOwn
    ? OWN_EVIDENCE_PATH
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
      {selfStarted ? (
        // The design gives this page no heading of its own above the panel.
        <h1 className="sr-only">New learning activity {activity.ref}</h1>
      ) : (
        <div className="flex items-center gap-3">
          <BackLink href={listHref} label="Back to learning activities" />
          <h1 className="text-xl font-bold text-neutral-900">{activity.ref}</h1>
        </div>
      )}

      {selfStarted ? (
        <SelfStartedOverview
          basics={{ primaryMethod, date, title }}
          onBasicsChange={(basics) => {
            setPrimaryMethod(basics.primaryMethod);
            setDate(basics.date);
            setTitle(basics.title);
          }}
          methodOptions={activity.methodOptions}
          criteriaGroups={groupSelectedCriteria(
            selfStarted.criteriaTree,
            criteriaIds,
          )}
          criteriaHref={getLearnerUnitPath(learnerId, activity.unitId)}
          onSetCriteria={() => setIsCriteriaOpen(true)}
        />
      ) : (
        <Panel
          title={isReadOnly ? "Learning Activity" : "Task Overview"}
          afterTitle={
            !isReadOnly && (
              <p className="rounded bg-red-50 px-2 py-0.5 text-xs text-red-700">
                This learning activity is assigned by your trainer so you can
                only send feedback and comments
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
      )}

      <div className="grid items-start gap-4 lg:grid-cols-[16rem_1fr]">
        <PlanSectionNav
          label="Sections of the learning activity"
          sections={sections}
          current={section}
          onSelect={selectSection}
        />

        <Panel title={SECTION_TITLES[section]}>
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
                    label={SECTION_TITLES.evidence}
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
                {/* A comment on a new activity is saved with it, so it has no files of its own. */}
                {!selfStarted && (
                  <PlanAttachments
                    files={commentFiles}
                    onChange={setCommentFiles}
                    emptyText=""
                  />
                )}
              </>
            )}

            {section === "visit" && selfStarted && visit && (
              <div className="grid gap-3 sm:grid-cols-2">
                <FilledField label="Visit Type:">
                  <select
                    value={visit.visitType}
                    onChange={(event) =>
                      setVisit({ ...visit, visitType: event.target.value })
                    }
                    className={filledControlClass}
                  >
                    {selfStarted.visitTypes.map((visitType) => (
                      <option key={visitType}>{visitType}</option>
                    ))}
                  </select>
                </FilledField>
                <MinutesField
                  label="Travel Time:"
                  className=""
                  value={visit.travelMinutes}
                  onChange={(travelMinutes) =>
                    setVisit({ ...visit, travelMinutes })
                  }
                />
              </div>
            )}

            {section === "journal" && selfStarted && (
              // The form keeps what is typed until "Save". Leaving the section
              // before that goes back to what was last saved.
              <JournalForm
                key={journalFormKey}
                initialDraft={journal}
                {...selfStarted.journalOptions}
                submitLabel="Save"
                onSubmit={(draft) => {
                  // TODO: save the journal with the activity through the API.
                  setJournal(draft);
                  setMessage(
                    "The journal is kept on this page only. Saving is not connected to a server yet.",
                  );
                }}
                onCancel={() => {
                  setJournalFormKey(journalFormKey + 1);
                  setMessage("");
                }}
              />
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
              {section === "journal" ? null : section === "feedback" &&
                !selfStarted ? (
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

      {selfStarted && isCriteriaOpen && (
        <SetCriteriaDialog
          tree={selfStarted.criteriaTree}
          initial={{ criteriaIds, evidence }}
          onSave={(choice) => {
            // TODO: save the criteria with the activity through the API.
            setCriteriaIds(choice.criteriaIds);
            setEvidence(choice.evidence);
          }}
          onClose={() => setIsCriteriaOpen(false)}
        />
      )}
    </div>
  );
}

interface MinutesFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** How many columns of the grid it sits in. The timesheet's grid is the default. */
  className?: string;
}

/** A grey box for a whole number of minutes. */
function MinutesField({
  label,
  value,
  onChange,
  className = "lg:col-span-2",
}: MinutesFieldProps) {
  return (
    <FilledField label={label} className={className}>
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
