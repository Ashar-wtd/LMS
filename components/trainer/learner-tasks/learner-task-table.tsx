"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Pill } from "@/components/ui/pill";
import { PillButton } from "@/components/ui/pill-button";
import { TASK_STATUSES } from "@/config/task-status";
import { cn } from "@/lib/cn";
import { formatDateTime, formatShortDate } from "@/lib/format";
import type { TrainerTask } from "@/types/tasks";

const COLUMNS = [
  "Date Set",
  "Task (click to open)",
  "Date Due",
  "Status",
  "Date completed",
  "Action",
];

/** What "Edit" can change on a task. */
export type TaskChanges = Pick<TrainerTask, "title" | "dueAt">;

interface LearnerTaskTableProps {
  tasks: TrainerTask[];
  onSave: (id: string, changes: TaskChanges) => void;
}

/** A learner's tasks. "Edit" turns a row black, with boxes for the title and due date. */
export function LearnerTaskTable({ tasks, onSave }: LearnerTaskTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[820px] border-collapse text-center text-xs text-neutral-900">
        <thead>
          <tr className="border-b border-neutral-200">
            {COLUMNS.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-3 py-2 font-normal text-neutral-500 first:text-left [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 && (
            <tr>
              <td colSpan={COLUMNS.length} className="py-10 text-neutral-500">
                No tasks match these filters.
              </td>
            </tr>
          )}
          {tasks.map((task) => {
            if (task.id === editingId) {
              return (
                <EditRow
                  key={task.id}
                  task={task}
                  onSave={(changes) => {
                    onSave(task.id, changes);
                    setEditingId(null);
                  }}
                  onCancel={() => setEditingId(null)}
                />
              );
            }

            // While one row is being edited the others wait.
            const isWaiting = editingId !== null;

            return (
              <tr key={task.id} className="border-b border-neutral-200">
                <td className="whitespace-nowrap px-3 py-3 text-left">
                  {formatDateTime(task.setAt)}
                </td>
                <td className="px-3 py-3">
                  <Link
                    href={`/trainer/tasks/${task.id}`}
                    className="underline underline-offset-2"
                  >
                    {task.title}
                  </Link>
                </td>
                <td className="whitespace-nowrap px-3 py-3">
                  {formatShortDate(task.dueAt.slice(0, 10))}
                </td>
                <td className="px-3 py-3">
                  <StatusPill task={task} />
                </td>
                <td className="whitespace-nowrap px-3 py-3">
                  <CompletedDate task={task} />
                </td>
                <td className="px-3 py-3">
                  <PillButton
                    disabled={isWaiting}
                    aria-label={`Edit task: ${task.title}`}
                    onClick={() => setEditingId(task.id)}
                    className="px-5"
                  >
                    Edit
                  </PillButton>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function StatusPill({ task }: { task: TrainerTask }) {
  const status = TASK_STATUSES[task.status];
  return <Pill tone={status.tone}>{status.label}</Pill>;
}

function CompletedDate({ task }: { task: TrainerTask }) {
  return task.completedAt && formatShortDate(task.completedAt.slice(0, 10));
}

interface EditRowProps {
  task: TrainerTask;
  onSave: (changes: TaskChanges) => void;
  onCancel: () => void;
}

/** The black row shown while a task's title and due date are being edited. */
function EditRow({ task, onSave, onCancel }: EditRowProps) {
  const [title, setTitle] = useState(task.title);
  const [dueDate, setDueDate] = useState(task.dueAt.slice(0, 10));
  const [dueTime, setDueTime] = useState(task.dueAt.slice(11, 16));
  const formId = `edit-task-${task.id}`;
  const fieldClass =
    "h-7 rounded border border-white bg-white px-2 text-xs text-neutral-900 outline-none focus:ring-2 focus:ring-neutral-400";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = title.trim();
    // The boxes are marked required, so the browser has already asked for them.
    if (trimmed && dueDate && dueTime) {
      onSave({ title: trimmed, dueAt: `${dueDate}T${dueTime}` });
    }
  }

  return (
    <tr className="bg-neutral-900 text-white">
      <td className="whitespace-nowrap rounded-l-lg px-3 py-3 text-left">
        {formatDateTime(task.setAt)}
      </td>
      <td className="px-3 py-3">
        {/* The form sits in one cell. The other cells join it by its id. */}
        <form id={formId} onSubmit={handleSubmit}>
          <input
            type="text"
            aria-label="Task"
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            autoFocus
            className={cn(fieldClass, "w-full min-w-56")}
          />
        </form>
      </td>
      <td className="px-3 py-3">
        <div className="flex justify-center gap-1.5">
          <input
            form={formId}
            type="date"
            aria-label="Due date"
            required
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            className={fieldClass}
          />
          <input
            form={formId}
            type="time"
            aria-label="Due time"
            required
            value={dueTime}
            onChange={(event) => setDueTime(event.target.value)}
            className={fieldClass}
          />
        </div>
      </td>
      <td className="px-3 py-3">
        <StatusPill task={task} />
      </td>
      <td className="whitespace-nowrap px-3 py-3">
        <CompletedDate task={task} />
      </td>
      <td className="rounded-r-lg px-3 py-3">
        <div className="flex justify-center gap-1.5">
          <PillButton tone="light" type="submit" form={formId} className="px-4">
            Save
          </PillButton>
          <PillButton tone="light" onClick={onCancel} className="px-4">
            Cancel
          </PillButton>
        </div>
      </td>
    </tr>
  );
}
