"use client";

import { useId, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { MONTH_NAMES } from "@/lib/charts";
import { cn } from "@/lib/cn";

interface TimelineItemProps {
  /** The day the item sits at on the timeline, "YYYY-MM-DD". */
  date: string;
  authorName: string;
  /** What opening the item shows, for screen readers, e.g. "new journal". */
  label: string;
  /** Green hint beside the name, shown while the item is closed. */
  prompt?: string;
  isOpen: boolean;
  onToggle: () => void;
  /** The last item has no line running on below it. */
  isLast?: boolean;
  children: ReactNode;
}

/**
 * One stop on the journal timeline: the date, a dot on the line, and a card
 * whose grey bar opens and closes it.
 */
export function TimelineItem({
  date,
  authorName,
  label,
  prompt,
  isOpen,
  onToggle,
  isLast = false,
  children,
}: TimelineItemProps) {
  const bodyId = useId();
  const [year, month, day] = date.split("-");

  return (
    <li className="grid grid-cols-[2.5rem_1rem_minmax(0,1fr)] gap-x-3">
      <p className="pt-1 text-xs leading-tight text-neutral-900">
        <span className="block text-lg font-bold leading-none">{day}</span>
        {MONTH_NAMES[Number(month) - 1]}
        <span className="block">{year}</span>
      </p>

      <div aria-hidden="true" className="relative flex justify-center">
        <span className="relative z-10 mt-2 size-4 rounded-full border-2 border-neutral-900 bg-white" />
        {!isLast && (
          <span className="absolute bottom-0 top-2 w-0.5 bg-neutral-900" />
        )}
      </div>

      <div className="pb-4">
        <div className="rounded-lg border border-neutral-200 bg-white">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls={bodyId}
            aria-label={`${isOpen ? "Hide" : "Show"} ${label}`}
            className={cn(
              "flex w-full flex-wrap items-center gap-x-3 gap-y-1 bg-neutral-100 px-3 py-2 text-left hover:bg-neutral-200",
              isOpen ? "rounded-t-lg" : "rounded-lg",
            )}
          >
            <Avatar name={authorName} size={24} />
            <span className="text-xs font-semibold text-neutral-900">
              {authorName}
            </span>
            {prompt && !isOpen && (
              <span className="rounded bg-green-200 px-1.5 py-0.5 text-xs text-green-900">
                {prompt}
              </span>
            )}
            <ChevronDown
              aria-hidden="true"
              className={cn(
                "ml-auto size-4 text-neutral-700 transition-transform",
                isOpen && "rotate-180",
              )}
            />
          </button>
          <div id={bodyId} hidden={!isOpen} className="p-3">
            {children}
          </div>
        </div>
      </div>
    </li>
  );
}
