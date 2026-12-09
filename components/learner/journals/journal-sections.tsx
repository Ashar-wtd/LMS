"use client";

import { useId, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ChevronDown,
  FileText,
  Rocket,
  SquareCheckBig,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  getLearningActivityPath,
  OWN_PORTFOLIO_ID,
} from "@/config/learner-portfolio";
import { cn } from "@/lib/cn";
import { formatCriterion } from "@/lib/criteria-tree";
import type { JournalActivity } from "@/types/journals";
import type { Criterion, TemplateResource } from "@/types/templates";

interface JournalSectionsProps {
  files: TemplateResource[];
  /** Files picked but not uploaded yet. Only the form has these. */
  newFiles?: File[];
  activityRefs: string[];
  criteriaIds: string[];
  /** Every activity and criterion there is, to show names for the ones chosen. */
  activities: JournalActivity[];
  criteria: Criterion[];
  /**
   * Called to take one thing off the journal. Leave out for a journal that is
   * only being read.
   */
  onRemove?: (
    kind: "file" | "newFile" | "activity" | "criterion",
    key: string,
  ) => void;
}

/**
 * The three bars under a journal: its files, the learning activities it is
 * linked to and the criteria it counts towards. Each shows how many it has
 * and opens to list them. A bar with nothing in it is left out.
 */
export function JournalSections({
  files,
  newFiles = [],
  activityRefs,
  criteriaIds,
  activities,
  criteria,
  onRemove,
}: JournalSectionsProps) {
  const removeButton = (
    kind: Parameters<NonNullable<typeof onRemove>>[0],
    key: string,
    name: string,
  ) =>
    onRemove && (
      <button
        type="button"
        onClick={() => onRemove(kind, key)}
        aria-label={`Remove ${name}`}
        className="rounded p-0.5 text-neutral-500 hover:bg-neutral-200 hover:text-neutral-900"
      >
        <X className="size-3.5" aria-hidden="true" />
      </button>
    );

  return (
    <div className="space-y-2">
      <Section
        title="Files"
        icon={FileText}
        count={files.length + newFiles.length}
      >
        {files.map((file) => (
          <li key={file.url} className="flex items-center gap-2">
            <a
              href={file.url}
              className="break-all underline underline-offset-2"
            >
              {file.name}
            </a>
            {removeButton("file", file.url, file.name)}
          </li>
        ))}
        {newFiles.map((file, index) => (
          // The same file can be picked twice, so the position is part of the key.
          <li key={`${file.name}-${index}`} className="flex items-center gap-2">
            <span className="break-all">{file.name}</span>
            <span className="text-neutral-500">(not uploaded yet)</span>
            {removeButton("newFile", String(index), file.name)}
          </li>
        ))}
      </Section>

      <Section
        title="Learning Activities"
        icon={Rocket}
        count={activityRefs.length}
      >
        {activityRefs.map((ref) => {
          const title = activities.find(
            (activity) => activity.ref === ref,
          )?.title;

          return (
            <li key={ref} className="flex items-center gap-2">
              <Link
                href={getLearningActivityPath(OWN_PORTFOLIO_ID, ref)}
                className="text-blue-600 hover:underline"
              >
                [{ref}]{title && ` ${title}`}
              </Link>
              {removeButton("activity", ref, ref)}
            </li>
          );
        })}
      </Section>

      <Section
        title="Criteria"
        icon={SquareCheckBig}
        count={criteriaIds.length}
      >
        {criteriaIds.map((id) => {
          const criterion = criteria.find((other) => other.id === id);
          const name = criterion ? formatCriterion(criterion) : `[${id}]`;

          return (
            <li key={id} className="flex items-center gap-2">
              {name}
              {removeButton("criterion", id, name)}
            </li>
          );
        })}
      </Section>
    </div>
  );
}

interface SectionProps {
  title: string;
  icon: LucideIcon;
  count: number;
  /** The list items. */
  children: ReactNode;
}

/** One grey bar that opens to show its list. Nothing is shown for an empty list. */
function Section({ title, icon: Icon, count, children }: SectionProps) {
  const listId = useId();
  const [isOpen, setIsOpen] = useState(false);

  if (count === 0) return null;

  return (
    <div className="rounded-lg bg-neutral-100">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={listId}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-neutral-900 hover:bg-neutral-200"
      >
        <Icon className="size-4 shrink-0" aria-hidden="true" />
        <span className="flex-1">{title}</span>
        <span className="rounded bg-indigo-200 px-1.5 text-xs font-semibold">
          <span className="sr-only">Number of items: </span>
          {count}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-3.5 text-neutral-500 transition-transform",
            isOpen && "rotate-180",
          )}
        />
      </button>
      <ul
        id={listId}
        hidden={!isOpen}
        className="space-y-1.5 px-3 pb-3 pl-10 text-xs text-neutral-900"
      >
        {children}
      </ul>
    </div>
  );
}
