import type { ReactNode } from "react";

interface PanelProps {
  title: string;
  /** Use "h1" when the panel title is also the page title. */
  headingLevel?: "h1" | "h2";
  /** Control shown at the right end of the title bar. */
  action?: ReactNode;
  children: ReactNode;
}

/** Card with a grey title bar. The non-collapsing sibling of CollapsibleSection. */
export function Panel({
  title,
  headingLevel: Heading = "h2",
  action,
  children,
}: PanelProps) {
  return (
    <section className="rounded-lg border border-neutral-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-t-lg bg-neutral-100 px-4 py-3">
        <Heading className="text-base font-semibold text-neutral-900">
          {title}
        </Heading>
        {action}
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}
