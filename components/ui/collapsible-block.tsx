"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

interface CollapsibleBlockProps {
  title: string;
  /** Short explanation shown under the title. */
  note?: string;
  children: ReactNode;
}

/** Titled block with a round black arrow that shows and hides its content. */
export function CollapsibleBlock({
  title,
  note,
  children,
}: CollapsibleBlockProps) {
  const [isOpen, setIsOpen] = useState(true);
  const contentId = useId();

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-neutral-900">{title}</h2>
          {note && <p className="mt-1.5 text-xs text-neutral-500">{note}</p>}
        </div>
        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          aria-expanded={isOpen}
          aria-controls={contentId}
          aria-label={`${isOpen ? "Hide" : "Show"} ${title}`}
          className="flex size-6 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white hover:bg-neutral-700"
        >
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-3.5 transition-transform",
              !isOpen && "-rotate-90",
            )}
          />
        </button>
      </div>
      <div id={contentId} hidden={!isOpen} className="mt-3">
        {children}
      </div>
    </div>
  );
}
