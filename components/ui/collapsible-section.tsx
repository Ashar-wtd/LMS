import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface CollapsibleSectionProps {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

/**
 * Section with a grey title bar that expands and collapses.
 * Uses the native <details> element, so it works without JavaScript.
 */
export function CollapsibleSection({
  title,
  defaultOpen = false,
  children,
}: CollapsibleSectionProps) {
  return (
    <details
      open={defaultOpen}
      className="group/section rounded-lg border border-transparent open:border-neutral-200"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg bg-neutral-100 px-4 py-3 hover:bg-neutral-200/70 group-open/section:rounded-b-none [&::-webkit-details-marker]:hidden">
        <h2 className="text-base font-semibold text-neutral-900">{title}</h2>
        <ChevronDown
          aria-hidden="true"
          className="size-4 text-neutral-600 transition-transform group-open/section:rotate-180"
        />
      </summary>
      <div className="p-4">{children}</div>
    </details>
  );
}
