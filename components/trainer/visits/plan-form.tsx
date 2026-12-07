"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { PlanAttachments } from "@/components/trainer/visits/plan-attachments";
import { PlanSectionNav } from "@/components/trainer/visits/plan-section-nav";
import { PlanTaskTable } from "@/components/trainer/visits/plan-task-table";
import { TaskDialog } from "@/components/trainer/visits/task-dialog";
import {
  NextVisitPanel,
  ThisVisitPanel,
} from "@/components/trainer/visits/visit-details-panels";
import {
  smallButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { LongTextField } from "@/components/ui/long-text-field";
import { Panel } from "@/components/ui/panel";
import { SignatureField } from "@/components/ui/signature-field";
import { createTaskDraft } from "@/lib/plan-tasks";
import type { CriteriaNode } from "@/types/templates";
import type {
  NewPlanDefaults,
  PlanFormOptions,
  PlanTaskDraft,
} from "@/types/visits";

/** Sections of the plan, in the order "Next" steps through them. */
const SECTIONS = {
  tasks: "Tasks",
  attachments: "Attachments",
  feedback: "Feedback & Comments",
  issues: "Issues Arising",
  signatures: "Signatures",
};

type Section = keyof typeof SECTIONS;

const SECTION_ORDER = Object.keys(SECTIONS) as Section[];

interface PlanFormProps {
  defaults: NewPlanDefaults;
  options: PlanFormOptions;
  criteriaTree: CriteriaNode[];
  completedCriteriaIds: string[];
  /** Where "Cancel" goes: the learner's Visits page. */
  cancelHref: string;
}

/**
 * A new Plan Of Activity/action: the visit, the next visit, and five sections
 * that "Information & Options" switches between.
 * TODO: nothing here is sent to a server yet. `handleSave` is where the plan
 * and its files should go to the API.
 */
export function PlanForm({
  defaults,
  options,
  criteriaTree,
  completedCriteriaIds,
  cancelHref,
}: PlanFormProps) {
  const [visit, setVisit] = useState(defaults.visit);
  const [nextVisit, setNextVisit] = useState(defaults.nextVisit);
  const [section, setSection] = useState<Section>("tasks");
  const [tasks, setTasks] = useState<PlanTaskDraft[]>([]);
  // The task open in the dialog, and the task waiting for "Delete" to be confirmed.
  const [openTask, setOpenTask] = useState<PlanTaskDraft | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<PlanTaskDraft | null>(null);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [feedback, setFeedback] = useState("");
  const [issues, setIssues] = useState("");
  const [signedIds, setSignedIds] = useState(() =>
    defaults.signatories.filter((s) => s.isSigned).map((s) => s.id),
  );
  const [titleError, setTitleError] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const nextSection = SECTION_ORDER[SECTION_ORDER.indexOf(section) + 1];

  function handleSaveTask(saved: PlanTaskDraft) {
    setTasks((current) =>
      saved.id
        ? current.map((task) => (task.id === saved.id ? saved : task))
        : [...current, { ...saved, id: crypto.randomUUID() }],
    );
    setOpenTask(null);
  }

  function deleteTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id));
    setOpenTask(null);
    setTaskToDelete(null);
  }

  function handleSave() {
    if (!visit.title.trim()) {
      setTitleError("Enter a title for the plan.");
      setMessage("");
      return;
    }
    setMessage(
      "The plan was not saved. Saving is not connected to a server yet.",
    );
  }

  return (
    <div className="space-y-5">
      <ThisVisitPanel
        visit={visit}
        options={options}
        titleError={titleError}
        onChange={(changes) => {
          setVisit({ ...visit, ...changes });
          if (changes.title !== undefined) setTitleError(null);
        }}
      />
      <NextVisitPanel
        nextVisit={nextVisit}
        onChange={(changes) => setNextVisit({ ...nextVisit, ...changes })}
      />

      <div className="grid items-start gap-5 lg:grid-cols-[17rem_1fr]">
        <PlanSectionNav
          label="Sections of the plan"
          sections={SECTIONS}
          current={section}
          onSelect={setSection}
        />

        <Panel
          title={section === "tasks" ? "Task" : SECTIONS[section]}
          action={
            section === "tasks" && (
              <button
                type="button"
                onClick={() =>
                  setOpenTask(
                    createTaskDraft({
                      date: defaults.taskDate,
                      startBy: options.startByOptions[0],
                      method: options.methods[0],
                    }),
                  )
                }
                className={smallButtonClass}
              >
                Add Task
                <Plus className="size-3.5" aria-hidden="true" />
              </button>
            )
          }
        >
          <div className="space-y-4">
            {section === "tasks" && (
              <>
                <p className="text-sm text-neutral-900">
                  Tasks listed here will be created after the learner signs the
                  plan, but will only be visible on or after the “Start date”.
                </p>
                <PlanTaskTable
                  tasks={tasks}
                  onEdit={setOpenTask}
                  onDelete={setTaskToDelete}
                />
              </>
            )}
            {section === "attachments" && (
              <PlanAttachments files={attachments} onChange={setAttachments} />
            )}
            {section === "feedback" && (
              <LongTextField
                label={SECTIONS.feedback}
                hideLabel
                name="feedback"
                value={feedback}
                onChange={setFeedback}
              />
            )}
            {section === "issues" && (
              <LongTextField
                label={SECTIONS.issues}
                hideLabel
                name="issues"
                value={issues}
                onChange={setIssues}
              />
            )}
            {section === "signatures" && (
              <div className="space-y-3">
                {defaults.signatories.map((signatory) => (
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
                  onClick={() => setSection(nextSection)}
                  className={smallButtonClass}
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSave}
                  className={smallButtonClass}
                >
                  Save
                </button>
              )}
              <Link href={cancelHref} className={smallSecondaryButtonClass}>
                Cancel
              </Link>
            </div>
          </div>
        </Panel>
      </div>

      {openTask && (
        <TaskDialog
          // A new key makes the dialog start fresh for each task.
          key={openTask.id || "new"}
          task={openTask}
          options={options}
          criteriaTree={criteriaTree}
          completedCriteriaIds={completedCriteriaIds}
          onSave={handleSaveTask}
          onDelete={() => deleteTask(openTask.id)}
          onClose={() => setOpenTask(null)}
        />
      )}
      <ConfirmDialog
        open={taskToDelete !== null}
        title="Delete task"
        message="Delete this task from the plan? This cannot be undone."
        confirmLabel="Delete"
        onConfirm={() => taskToDelete && deleteTask(taskToDelete.id)}
        onCancel={() => setTaskToDelete(null)}
      />
    </div>
  );
}
