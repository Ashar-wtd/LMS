"use client";

import { useMemo, useState } from "react";
import { TaskFiltersBar } from "@/components/trainer/tasks/task-filters";
import {
  taskActionClass,
  TaskTable,
} from "@/components/trainer/tasks/task-table";
import { TRAINER_PORTAL_LINKS } from "@/config/trainer-nav";
import {
  countOutstandingTasks,
  EMPTY_TASK_FILTERS,
  filterTasks,
  getTaskLearners,
} from "@/lib/tasks";
import type { CohortOption } from "@/types/cohort";
import type { TrainerTask } from "@/types/tasks";

interface TaskBoardProps {
  tasks: TrainerTask[];
  cohorts: CohortOption[];
}

/** Filter bar, pending-task notice and task table. Filtering runs in the browser. */
export function TaskBoard({ tasks, cohorts }: TaskBoardProps) {
  const [filters, setFilters] = useState(EMPTY_TASK_FILTERS);
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);

  const shownTasks = useMemo(
    () => tasks.filter((task) => !hiddenIds.includes(task.id)),
    [tasks, hiddenIds],
  );
  const visibleTasks = useMemo(
    () => filterTasks(shownTasks, filters),
    [shownTasks, filters],
  );
  const learners = useMemo(() => getTaskLearners(tasks), [tasks]);
  const outstandingCount = countOutstandingTasks(shownTasks);

  /** TODO: also tell the API, so the task stays hidden after a refresh. */
  function handleHide(task: TrainerTask) {
    setHiddenIds((ids) => [...ids, task.id]);
  }

  /** TODO: open the reassign dialog once it is designed. */
  function handleReassign() {}

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <TaskFiltersBar
          filters={filters}
          onChange={setFilters}
          cohorts={cohorts}
          learners={learners}
        />
        {outstandingCount > 0 && (
          <p
            role="status"
            className="rounded-md bg-amber-200 px-3 py-1.5 text-xs text-neutral-900"
          >
            {outstandingCount === 1
              ? "There is 1 pending task!"
              : `There are ${outstandingCount} pending tasks!`}
          </p>
        )}
      </div>

      <TaskTable
        tasks={visibleTasks}
        tasksHref={TRAINER_PORTAL_LINKS.tasks}
        renderActions={(task) => (
          <>
            <button
              type="button"
              onClick={handleReassign}
              className={taskActionClass}
            >
              Reassign task
            </button>
            <button
              type="button"
              onClick={() => handleHide(task)}
              aria-label={`Hide task: ${task.title}`}
              className={taskActionClass}
            >
              Hide
            </button>
          </>
        )}
      />
    </div>
  );
}
