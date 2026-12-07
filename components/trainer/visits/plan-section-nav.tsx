import { ChevronRight, CircleArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface PlanSectionNavProps<Section extends string> {
  /** What the list is, for screen readers, e.g. "Sections of the plan". */
  label: string;
  /** Sections in the order they are filled in, with the text shown for each. */
  sections: Record<Section, string>;
  current: Section;
  onSelect: (section: Section) => void;
}

/** "Information & Options": switches between the sections of a plan or a review. */
export function PlanSectionNav<Section extends string>({
  label,
  sections,
  current,
  onSelect,
}: PlanSectionNavProps<Section>) {
  return (
    <nav
      aria-label={label}
      className="rounded-lg border border-neutral-200 bg-white"
    >
      <h2 className="rounded-t-lg bg-neutral-100 px-4 py-3 text-sm font-semibold text-neutral-900">
        Information & Options
      </h2>
      <ul className="space-y-1 p-1.5">
        {(Object.keys(sections) as Section[]).map((section) => {
          const isCurrent = section === current;

          return (
            <li key={section}>
              <button
                type="button"
                onClick={() => onSelect(section)}
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-md px-3 py-3 text-left text-xs",
                  isCurrent
                    ? "bg-neutral-900 text-white"
                    : "text-neutral-900 hover:bg-neutral-100",
                )}
              >
                <CircleArrowRight
                  className="size-4 shrink-0"
                  aria-hidden="true"
                />
                <span className="flex-1">{sections[section]}</span>
                <ChevronRight
                  className={cn(
                    "size-3.5 shrink-0",
                    !isCurrent && "text-neutral-400",
                  )}
                  aria-hidden="true"
                />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
