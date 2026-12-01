import { InlineSelect } from "@/components/ui/inline-select";
import { TASK_STATUSES } from "@/config/task-status";
import type { CohortOption } from "@/types/cohort";
import type { TaskFilters, TaskStatus } from "@/types/tasks";

interface TaskFiltersBarProps {
  filters: TaskFilters;
  onChange: (filters: TaskFilters) => void;
  cohorts: CohortOption[];
  learners: { id: string; name: string }[];
}

const STATUS_OPTIONS = Object.entries(TASK_STATUSES).map(([value, status]) => ({
  value,
  label: status.label,
}));

/** Filter dropdowns for the Tasks page. Each one takes effect straight away. */
export function TaskFiltersBar({
  filters,
  onChange,
  cohorts,
  learners,
}: TaskFiltersBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <InlineSelect
        label="Cohort:"
        value={filters.cohortId}
        onChange={(cohortId) => onChange({ ...filters, cohortId })}
        options={[
          { value: "", label: "Show All" },
          ...cohorts.map((cohort) => ({
            value: cohort.id,
            label: cohort.name,
          })),
        ]}
      />
      <InlineSelect
        label="Learner:"
        value={filters.learnerId}
        onChange={(learnerId) => onChange({ ...filters, learnerId })}
        options={[
          { value: "", label: "Everyone" },
          ...learners.map((learner) => ({
            value: learner.id,
            label: learner.name,
          })),
        ]}
      />
      {/* TODO: add the period options once they are decided, and filter by them. */}
      <InlineSelect
        label="Period:"
        value=""
        onChange={() => {}}
        options={[{ value: "", label: "Show All" }]}
      />
      <InlineSelect
        label="Status:"
        value={filters.status}
        onChange={(status) =>
          onChange({ ...filters, status: status as TaskStatus | "" })
        }
        options={[{ value: "", label: "Show All" }, ...STATUS_OPTIONS]}
      />
    </div>
  );
}
