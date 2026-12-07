import { PillButton } from "@/components/ui/pill-button";
import { formatShortDate } from "@/lib/format";
import { describeTaskActivity } from "@/lib/plan-tasks";
import type { PlanTaskDraft } from "@/types/visits";

interface PlanTaskTableProps {
  tasks: PlanTaskDraft[];
  onEdit: (task: PlanTaskDraft) => void;
  onDelete: (task: PlanTaskDraft) => void;
}

const headerClass =
  "px-3 py-2.5 font-normal [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200";

/** Tasks added to the plan, with their dates and Edit and Delete buttons. */
export function PlanTaskTable({ tasks, onEdit, onDelete }: PlanTaskTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[30rem] border-collapse text-xs text-neutral-900">
        <thead>
          <tr className="border-b border-neutral-200 text-neutral-500">
            <th scope="col" className={`${headerClass} text-left`}>
              Task Overview
            </th>
            <th scope="col" className={headerClass}>
              Start Date
            </th>
            <th scope="col" className={headerClass}>
              Due Date
            </th>
            <th scope="col" className={headerClass}>
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 && (
            <tr>
              <td colSpan={4} className="py-8 text-center text-neutral-500">
                No tasks have been added yet.
              </td>
            </tr>
          )}
          {tasks.map((task, index) => (
            <tr key={task.id} className="border-b border-neutral-200">
              <td className="px-3 py-3 leading-relaxed">
                <p>Learner Instructions:</p>
                <p className="whitespace-pre-line">
                  {task.instructions || "None"}
                </p>
                <p className="mt-2">{describeTaskActivity(task)}</p>
                <p>Start by: {task.startBy}</p>
              </td>
              <td className="px-3 py-3 text-center">
                {formatShortDate(task.startDate)}
              </td>
              <td className="px-3 py-3 text-center">
                {formatShortDate(task.dueDate)}
              </td>
              <td className="px-3 py-3 text-center">
                <span className="inline-flex gap-1.5">
                  <PillButton
                    onClick={() => onEdit(task)}
                    aria-label={`Edit task ${index + 1}`}
                  >
                    Edit
                  </PillButton>
                  <PillButton
                    onClick={() => onDelete(task)}
                    aria-label={`Delete task ${index + 1}`}
                  >
                    Delete
                  </PillButton>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
