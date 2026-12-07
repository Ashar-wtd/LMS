"use client";

import { useState } from "react";
import {
  LearnerTaskTable,
  type TaskChanges,
} from "@/components/trainer/learner-tasks/learner-task-table";
import { InlineSelect } from "@/components/ui/inline-select";
import { Panel } from "@/components/ui/panel";
import { TASK_STATUSES } from "@/config/task-status";
import { getLocalIsoNow } from "@/lib/date";
import {
  countOutstandingTasks,
  filterLearnerTasks,
  getPeriodStart,
  TASK_PERIODS,
  type LearnerTaskFilters,
} from "@/lib/tasks";
import type { TaskStatus, TrainerTask } from "@/types/tasks";

interface LearnerTaskListProps {
  initialTasks: TrainerTask[];
}

/**
 * "All tasks" for one learner: two filters, a count of what is still to do,
 * and the table. Filtering runs in the browser.
 */
export function LearnerTaskList({ initialTasks }: LearnerTaskListProps) {
  const [tasks, setTasks] = useState(initialTasks);
  // "" is "Show all". Otherwise the number of days the period goes back.
  const [periodDays, setPeriodDays] = useState("");
  const [filters, setFilters] = useState<LearnerTaskFilters>({
    setSince: null,
    status: "",
  });

  const pendingCount = countOutstandingTasks(tasks);

  function handlePeriodChange(days: string) {
    setPeriodDays(days);
    // Today's date is read here, on the click, so the page renders the same
    // on the server and in the browser.
    const today = getLocalIsoNow().slice(0, 10);
    setFilters({
      ...filters,
      setSince: days ? getPeriodStart(today, Number(days)) : null,
    });
  }

  /** TODO: save the change through the API. For now it only shows on screen. */
  function handleSave(id: string, changes: TaskChanges) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, ...changes } : task)),
    );
  }

  return (
    <Panel
      title="All tasks"
      headingLevel="h1"
      action={
        pendingCount > 0 && (
          <p
            role="status"
            className="rounded-md bg-red-100 px-2 py-1 text-xs font-medium text-red-600"
          >
            {pendingCount === 1
              ? "There is 1 pending task by learner"
              : `There are ${pendingCount} pending tasks by learner`}
          </p>
        )
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <p className="text-xs font-semibold text-neutral-900">Filter by:</p>
          <InlineSelect
            label="Period:"
            value={periodDays}
            onChange={handlePeriodChange}
            options={[
              { value: "", label: "Show all" },
              ...TASK_PERIODS.map(({ days, label }) => ({
                value: String(days),
                label,
              })),
            ]}
          />
          <InlineSelect
            label="Status:"
            value={filters.status}
            onChange={(status) =>
              setFilters({ ...filters, status: status as TaskStatus | "" })
            }
            options={[
              { value: "", label: "Show all" },
              ...Object.entries(TASK_STATUSES).map(([value, { label }]) => ({
                value,
                label,
              })),
            ]}
          />
        </div>

        <LearnerTaskTable
          tasks={filterLearnerTasks(tasks, filters)}
          onSave={handleSave}
        />
      </div>
    </Panel>
  );
}
