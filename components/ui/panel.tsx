import type { ReactNode } from "react";

interface PanelProps {
  title: string;
  children: ReactNode;
}

/** Card with a grey title bar. The non-collapsing sibling of CollapsibleSection. */
export function Panel({ title, children }: PanelProps) {
  return (
    <section className="rounded-lg border border-neutral-200 bg-white">
      <h2 className="rounded-t-lg bg-neutral-100 px-4 py-3 text-base font-semibold text-neutral-900">
        {title}
      </h2>
      <div className="p-4">{children}</div>
    </section>
  );
}
