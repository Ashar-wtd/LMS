import Link from "next/link";
import { Pill } from "@/components/ui/pill";
import { TASK_STATUSES } from "@/config/task-status";
import { cn } from "@/lib/cn";
import { formatDateTime } from "@/lib/format";
import type { TrainerTask } from "@/types/tasks";

const COLUMNS = [
  "Date Set",
  "Task (click to open)",
  "Date Due",
  "Date Completed",
  "Status",
  "Action",
];

const actionButtonClass =
  "rounded-full bg-neutral-900 px-3 py-0.5 text-[11px] font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";

interface TaskTableProps {
  tasks: TrainerTask[];
  onReassign: (task: TrainerTask) => void;
  onHide: (task: TrainerTask) => void;
}

export function TaskTable({ tasks, onReassign, onHide }: TaskTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px] border-collapse text-center text-xs text-neutral-900">
        <thead>
          <tr className="border-y border-neutral-200">
            {COLUMNS.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-3 py-2 font-normal text-neutral-500 first:text-left last:text-left [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200"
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
            const status = TASK_STATUSES[task.status];

            return (
              <tr key={task.id} className="border-b border-neutral-200">
                <td className="whitespace-nowrap px-3 py-4 text-left">
                  {formatDateTime(task.setAt)}
                </td>
                <td className="px-3 py-4">
                  <Link
                    href={`/trainer/tasks/${task.id}`}
                    className={cn(
                      "mx-auto block max-w-56 hover:underline",
                      task.status === "overdue"
                        ? "text-red-600"
                        : "text-blue-600",
                    )}
                  >
                    {task.title}
                  </Link>
                </td>
                <td className="whitespace-nowrap px-3 py-4">
                  {formatDateTime(task.dueAt)}
                </td>
                <td className="whitespace-nowrap px-3 py-4">
                  {task.completedAt && formatDateTime(task.completedAt)}
                </td>
                <td className="px-3 py-4">
                  <Pill tone={status.tone}>{status.label}</Pill>
                </td>
                <td className="px-3 py-4">
                  <div className="flex gap-1.5 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onReassign(task)}
                      className={actionButtonClass}
                    >
                      Reassign task
                    </button>
                    <button
                      type="button"
                      onClick={() => onHide(task)}
                      aria-label={`Hide task: ${task.title}`}
                      className={actionButtonClass}
                    >
                      Hide
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
