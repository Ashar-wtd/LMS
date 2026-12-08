import Link from "next/link";
import { ArrowDown, ArrowUp, Calendar, UserRound } from "lucide-react";
import { ProgressMeter } from "@/components/ui/progress-meter";
import { Pill } from "@/components/ui/pill";
import { getLearnerPath, getPanelPath } from "@/config/learner-portfolio";
import { cn } from "@/lib/cn";
import { formatShortDate } from "@/lib/format";
import type {
  LearnerProgress,
  LearnerSort,
  LearnerSortKey,
} from "@/types/learner-dashboard";

interface Column {
  label: string;
  /** Set on the columns the user can sort by. */
  sortKey?: LearnerSortKey;
  className?: string;
}

const COLUMNS: Column[] = [
  { label: "Learner", className: "text-left" },
  { label: "Learning aim" },
  { label: "Progress (Target)%", sortKey: "progressPercent" },
  { label: "Planned End Date", sortKey: "plannedEndDate" },
  { label: "Target Deviation", sortKey: "targetDeviationPercent" },
  { label: "Next Progress Review Date", sortKey: "nextProgressReviewDate" },
  { label: "Units Signed Off" },
  { label: "Task" },
  { label: "Portfolio Options" },
];

/** Shortcuts into a learner's portfolio. */
const getPortfolioLinks = (learnerId: string) => [
  {
    label: "Learning Activities",
    href: getLearnerPath(learnerId, "learning-activities"),
  },
  { label: "Activity/action", href: getPanelPath(learnerId, "plans") },
  { label: "Gap Analysis", href: getLearnerPath(learnerId, "gap-analysis") },
];

interface LearnerTableProps {
  learners: LearnerProgress[];
  sort: LearnerSort | null;
  onSortChange: (key: LearnerSortKey) => void;
}

export function LearnerTable({
  learners,
  sort,
  onSortChange,
}: LearnerTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[980px] border-collapse text-center text-xs text-neutral-900">
        <thead>
          <tr className="border-y border-neutral-200">
            {COLUMNS.map((column) => (
              <ColumnHeader
                key={column.label}
                column={column}
                sort={sort}
                onSortChange={onSortChange}
              />
            ))}
          </tr>
        </thead>
        <tbody>
          {learners.length === 0 && (
            <tr>
              <td colSpan={COLUMNS.length} className="py-10 text-neutral-500">
                No learners match these filters.
              </td>
            </tr>
          )}
          {learners.map((learner) => (
            <LearnerRow key={learner.id} learner={learner} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface ColumnHeaderProps {
  column: Column;
  sort: LearnerSort | null;
  onSortChange: (key: LearnerSortKey) => void;
}

function ColumnHeader({ column, sort, onSortChange }: ColumnHeaderProps) {
  const { label, sortKey, className } = column;
  const headerClass = cn(
    "px-3 py-2 font-normal text-neutral-500 [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200",
    className,
  );

  if (!sortKey) {
    return (
      <th scope="col" className={headerClass}>
        {label}
      </th>
    );
  }

  const isSorted = sort?.key === sortKey;
  const SortIcon = isSorted && sort.direction === "asc" ? ArrowUp : ArrowDown;

  return (
    <th
      scope="col"
      aria-sort={
        isSorted
          ? sort.direction === "asc"
            ? "ascending"
            : "descending"
          : undefined
      }
      className={headerClass}
    >
      <button
        type="button"
        onClick={() => onSortChange(sortKey)}
        className="inline-flex items-center gap-2 rounded hover:text-neutral-900"
      >
        <SortIcon
          aria-hidden="true"
          className={cn(
            "size-3.5 shrink-0",
            isSorted ? "text-neutral-900" : "text-neutral-500",
          )}
        />
        <span className={cn("max-w-24", isSorted && "text-neutral-900")}>
          {label}
        </span>
      </button>
    </th>
  );
}

function LearnerRow({ learner }: { learner: LearnerProgress }) {
  const isBehindTarget = learner.targetDeviationPercent < 0;

  return (
    <tr className="border-b border-neutral-200">
      <th scope="row" className="px-3 py-4 text-left font-normal">
        <div className="flex items-center gap-2.5">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white">
            <UserRound className="size-3.5" aria-hidden="true" />
          </span>
          <div className="whitespace-nowrap">
            <Link
              href={getLearnerPath(learner.id)}
              className="block text-sm font-medium hover:underline"
            >
              {learner.name}
            </Link>
            <p className="text-[11px] text-neutral-400">{learner.programme}</p>
          </div>
        </div>
      </th>

      <td className="max-w-36 px-3 py-4 font-medium">{learner.learningAim}</td>

      <td className="px-3 py-4">
        <div className="inline-flex flex-col gap-1.5">
          <ProgressMeter label="Progress" value={learner.progressPercent} />
          <ProgressMeter label="Target" value={learner.targetPercent} />
        </div>
      </td>

      <td className="whitespace-nowrap px-3 py-4">
        <span className="inline-flex items-center gap-1.5 text-sm">
          <Calendar className="size-3.5 text-neutral-500" aria-hidden="true" />
          {formatShortDate(learner.plannedEndDate)}
        </span>
      </td>

      <td className="px-3 py-4">
        <Pill tone={isBehindTarget ? "danger" : "success"}>
          {learner.targetDeviationPercent}%
        </Pill>
      </td>

      <td className="px-3 py-4">
        {learner.nextProgressReviewDate ? (
          <Pill tone={learner.isProgressReviewOverdue ? "danger" : "neutral"}>
            {formatShortDate(learner.nextProgressReviewDate)}
            {learner.isProgressReviewOverdue && (
              <span className="sr-only"> (overdue)</span>
            )}
          </Pill>
        ) : (
          <Pill>None Scheduled</Pill>
        )}
      </td>

      <td className="px-3 py-4 text-sm">
        {learner.unitsSignedOff}/{learner.unitsTotal}
      </td>

      <td className="px-3 py-4">
        <span
          aria-label={`${learner.taskCount} tasks`}
          className="inline-flex size-5 items-center justify-center rounded-full bg-amber-400 text-[11px] font-semibold text-neutral-900"
        >
          {learner.taskCount}
        </span>
      </td>

      <td className="px-3 py-4">
        <ul className="inline-flex flex-col items-center gap-1.5">
          {getPortfolioLinks(learner.id).map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="inline-block whitespace-nowrap rounded-full bg-neutral-900 px-2.5 py-0.5 text-[11px] font-medium text-white hover:bg-neutral-700"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </td>
    </tr>
  );
}
