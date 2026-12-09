import type { ReactNode } from "react";
import Link from "next/link";
import { Pill } from "@/components/ui/pill";
import { TASK_STATUSES } from "@/config/task-status";
import { cn } from "@/lib/cn";
import { formatDateTime } from "@/lib/format";
import type { TrainerTask } from "@/types/tasks";

const getColumns = (hasLinks: boolean) => [
  "Date Set",
  hasLinks ? "Task (click to open)" : "Task",
  "Date Due",
  "Date Completed",
  "Status",
  "Action",
];

/** Class of the small black buttons in the "Action" column. */
export const taskActionClass =
  "rounded-full bg-neutral-900 px-3 py-0.5 text-[11px] font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";

interface TaskTableProps {
  tasks: TrainerTask[];
  /**
   * Address of the task list. A task's own page is that followed by "/" and
   * its id, and the task's title links to it. Leave out for plain titles.
   */
  tasksHref?: string;
  /** Show each status as a coloured dot and word instead of a pill. */
  compactStatus?: boolean;
  /** The buttons at the end of a task's row. */
  renderActions: (task: TrainerTask) => ReactNode;
}

/** Tasks, one per row, with whatever buttons the page gives each one. */
export function TaskTable({
  tasks,
  tasksHref,
  compactStatus = false,
  renderActions,
}: TaskTableProps) {
  const columns = getColumns(Boolean(tasksHref));

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px] border-collapse text-center text-xs text-neutral-900">
        <thead>
          <tr className="border-y border-neutral-200">
            {columns.map((column) => (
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
              <td colSpan={columns.length} className="py-10 text-neutral-500">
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
                  {tasksHref ? (
                    <Link
                      href={`${tasksHref}/${task.id}`}
                      className={cn(
                        "mx-auto block max-w-56 hover:underline",
                        task.status === "overdue"
                          ? "text-red-600"
                          : "text-blue-600",
                      )}
                    >
                      {task.title}
                    </Link>
                  ) : (
                    <span className="mx-auto block max-w-72">{task.title}</span>
                  )}
                </td>
                <td className="whitespace-nowrap px-3 py-4">
                  {formatDateTime(task.dueAt)}
                </td>
                <td className="whitespace-nowrap px-3 py-4">
                  {task.completedAt && formatDateTime(task.completedAt)}
                </td>
                <td className="px-3 py-4">
                  {compactStatus ? (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 whitespace-nowrap",
                        status.textClass,
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-current"
                      />
                      {status.label}
                    </span>
                  ) : (
                    <Pill tone={status.tone}>{status.label}</Pill>
                  )}
                </td>
                <td className="px-3 py-4">
                  <div className="flex gap-1.5 whitespace-nowrap">
                    {renderActions(task)}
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
