import type { ReactNode } from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import type { PlanTask } from "@/types/templates";

interface PlanTaskCardProps {
  task: PlanTask;
  /** Label above the instructions, e.g. "Learner Instructions". */
  instructionsLabel: string;
  /** Page that lists the unit's outcomes and criteria. */
  unitHref: string;
  /** Extra labelled values after "Map Evidence", such as the dates. */
  extraFields?: ReactNode;
  /** Button shown at the bottom right, such as "Edit date". */
  action?: ReactNode;
}

/** Grey card describing one task of a Plan Of Activity/action. */
export function PlanTaskCard({
  task,
  instructionsLabel,
  unitHref,
  extraFields,
  action,
}: PlanTaskCardProps) {
  return (
    <div className="rounded-lg bg-neutral-100 p-4 text-xs">
      <p className="text-neutral-900">{instructionsLabel}</p>
      <div className="mt-2 space-y-1 leading-relaxed text-neutral-500">
        {task.instructions.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-3">
        <TaskField label="Learning Outcomes">
          <Link
            href={unitHref}
            className="text-blue-600 underline underline-offset-2"
          >
            {task.unit.label}
          </Link>
        </TaskField>
        <TaskField label="Method:">{task.method}</TaskField>
        <TaskField label="Start by:">{task.startBy}</TaskField>
        <TaskField label="Map Evidence:">{task.mapEvidence}</TaskField>
        {extraFields}
        <TaskField label="Learning Resources:">
          <ul className="space-y-1">
            {task.resources.map((resource) => (
              <li key={resource.name}>
                <a
                  href={resource.url}
                  className="inline-flex items-center gap-1.5 text-neutral-900 underline underline-offset-2"
                >
                  <FileText className="size-3.5" aria-hidden="true" />
                  {resource.name}
                </a>
              </li>
            ))}
          </ul>
        </TaskField>
      </dl>

      {action && <div className="mt-3 flex justify-end">{action}</div>}
    </div>
  );
}

interface TaskFieldProps {
  label: string;
  children: ReactNode;
}

/** One labelled value inside a PlanTaskCard. */
export function TaskField({ label, children }: TaskFieldProps) {
  return (
    <div>
      <dt className="text-neutral-900">{label}</dt>
      <dd className="mt-1.5 text-neutral-500">{children}</dd>
    </div>
  );
}
