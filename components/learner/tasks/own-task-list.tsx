"use client";

import Link from "next/link";
import { useState } from "react";
import {
  taskActionClass,
  TaskTable,
} from "@/components/trainer/tasks/task-table";
import { InlineSelect } from "@/components/ui/inline-select";
import { Panel } from "@/components/ui/panel";
import { getLocalIsoNow } from "@/lib/date";
import {
  countOutstandingTasks,
  getPeriodStart,
  isInTaskGroup,
  OWN_TASK_GROUPS,
  TASK_PERIODS,
  type OwnTaskGroup,
} from "@/lib/tasks";
import type { TrainerTask } from "@/types/tasks";

interface OwnTaskListProps {
  tasks: TrainerTask[];
  /** Address of this list. A task's own page is under it. */
  tasksHref: string;
}

/**
 * "Tasks" in the learner's own portal: what they have been asked to do, with
 * two filters and a count of what is still to be finished. Filtering runs in
 * the browser.
 */
export function OwnTaskList({ tasks, tasksHref }: OwnTaskListProps) {
  // "" is "Show all". Otherwise the number of days the period goes back.
  const [periodDays, setPeriodDays] = useState("");
  // The earliest "date set" the period allows, or `null` for any date.
  const [setSince, setSetSince] = useState<string | null>(null);
  const [group, setGroup] = useState<OwnTaskGroup | "">("");

  const pendingCount = countOutstandingTasks(tasks);
  // ISO dates sort like text, so they can be compared as strings.
  const visibleTasks = tasks.filter(
    (task) =>
      (!setSince || task.setAt.slice(0, 10) >= setSince) &&
      (!group || isInTaskGroup(task, group)),
  );

  function handlePeriodChange(days: string) {
    setPeriodDays(days);
    // Today's date is read here, on the click, so the page renders the same
    // on the server and in the browser.
    const today = getLocalIsoNow().slice(0, 10);
    setSetSince(days ? getPeriodStart(today, Number(days)) : null);
  }

  return (
    <Panel title="Tasks" headingLevel="h1">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <InlineSelect
              label="Period:"
              value={periodDays}
              onChange={handlePeriodChange}
              options={[
                { value: "", label: "Show All" },
                ...TASK_PERIODS.map(({ days, label }) => ({
                  value: String(days),
                  label,
                })),
              ]}
            />
            <InlineSelect
              label="Status:"
              value={group}
              onChange={(value) => setGroup(value as OwnTaskGroup | "")}
              options={[{ value: "", label: "Show All" }, ...OWN_TASK_GROUPS]}
            />
          </div>

          {pendingCount > 0 && (
            <p
              role="status"
              className="rounded-md bg-amber-200 px-3 py-1.5 text-xs text-neutral-900"
            >
              {pendingCount === 1
                ? "There is 1 pending task!"
                : `There are ${pendingCount} pending tasks!`}
            </p>
          )}
        </div>

        <TaskTable
          tasks={visibleTasks}
          compactStatus
          renderActions={(task) => (
            // TODO: the page for one task is not designed yet.
            <Link href={`${tasksHref}/${task.id}`} className={taskActionClass}>
              More Details
              <span className="sr-only">: {task.title}</span>
            </Link>
          )}
        />
      </div>
    </Panel>
  );
}
