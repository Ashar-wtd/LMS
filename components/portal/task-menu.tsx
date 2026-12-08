"use client";

import Link from "next/link";
import { useCallback, useId, useRef, useState } from "react";
import { ArrowRight, ChevronRight, ClipboardList } from "lucide-react";
import {
  getBadgeLabel,
  IconBadge,
  iconBadgeButtonClass,
} from "@/components/portal/icon-badge-button";
import { TASK_STATUSES } from "@/config/task-status";
import { useDismiss } from "@/hooks/use-dismiss";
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
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const close = useCallback(() => setOpen(false), []);
  useDismiss(containerRef, open, close);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={getBadgeLabel("Tasks", data.outstandingCount)}
        aria-expanded={open}
        aria-controls={panelId}
        className={iconBadgeButtonClass}
      >
        <ClipboardList className="size-5" aria-hidden="true" />
        <IconBadge count={data.outstandingCount} />
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute right-0 top-full z-50 mt-2 w-64 rounded-lg border border-neutral-200 bg-white p-1 shadow-lg"
        >
          {data.recent.length === 0 ? (
            <p className="px-3 py-4 text-center text-xs text-neutral-500">
              No recent tasks.
            </p>
          ) : (
            <ul>
              {data.recent.map((task) => {
                const status = TASK_STATUSES[task.status];

                return (
                  <li key={task.id}>
                    <Link
                      href={`${tasksHref}/${task.id}`}
                      onClick={close}
                      className="flex items-center justify-between gap-3 rounded-md px-3 py-2.5 hover:bg-neutral-100"
                    >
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
                      <ChevronRight
                        className="size-4 shrink-0 text-neutral-400"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}

          <Link
            href={tasksHref}
            onClick={close}
            className="flex items-center justify-center gap-1.5 rounded-md px-3 py-2.5 text-xs font-medium text-blue-600 hover:bg-neutral-100"
          >
            Show All Tasks
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
