import type { ReactNode } from "react";

interface PanelProps {
  title: string;
  /** Use "h1" when the panel title is also the page title. */
  headingLevel?: "h1" | "h2";
  children: ReactNode;
}

/** Card with a grey title bar. The non-collapsing sibling of CollapsibleSection. */
export function Panel({
  title,
  headingLevel: Heading = "h2",
  children,
}: PanelProps) {
  return (
    <section className="rounded-lg border border-neutral-200 bg-white">
      <Heading className="rounded-t-lg bg-neutral-100 px-4 py-3 text-base font-semibold text-neutral-900">
        {title}
      </Heading>
      <div className="p-4">{children}</div>
    </section>
  );
}
