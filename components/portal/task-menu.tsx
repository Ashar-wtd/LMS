import { ClipboardList } from "lucide-react";
import { TopbarMenu } from "@/components/portal/topbar-menu";
import { TASK_STATUSES } from "@/config/task-status";
import { cn } from "@/lib/cn";
import { formatDateTime } from "@/lib/format";
import type { TaskMenuData } from "@/types/tasks";

interface TaskMenuProps {
  data: TaskMenuData;
  /** The task list. One task is at this address followed by "/" and its id. */
  tasksHref: string;
}

/** Top bar button that opens a short list of the most recent tasks. */
export function TaskMenu({ data, tasksHref }: TaskMenuProps) {
  return (
    <TopbarMenu
      label="Tasks"
      count={data.outstandingCount}
      icon={<ClipboardList className="size-5" aria-hidden="true" />}
      emptyText="No recent tasks."
      allLabel="Show All Tasks"
      allHref={tasksHref}
      items={data.recent.map((task) => {
        const status = TASK_STATUSES[task.status];

        return {
          key: task.id,
          href: `${tasksHref}/${task.id}`,
          content: (
            <span className="min-w-0">
              <span className="block text-xs font-semibold text-neutral-900">
                {task.title}
              </span>
              <span className="mt-1 block text-xs text-neutral-700">
                {formatDateTime(task.updatedAt)}
              </span>
              <span
                className={cn(
                  "mt-1 flex items-center gap-1.5 text-[11px]",
                  status.textClass,
                )}
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-current"
                />
                {status.label}
              </span>
            </span>
          ),
        };
      })}
    />
  );
}
