import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface StatCardProps {
  /** Small grey line above the title, e.g. "Statistics". */
  kicker: string;
  /** Leave out when the content supplies its own heading, as the calendar does. */
  title?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function StatCard({
  kicker,
  title,
  children,
  className,
}: StatCardProps) {
  return (
    <section
      className={cn(
        "flex flex-col rounded-xl border border-neutral-200 bg-white p-5",
        className,
      )}
    >
      <p className="text-xs text-neutral-500">{kicker}</p>
      {title ? (
        <>
          <h3 className="mt-1 border-b border-neutral-200 pb-3 text-base font-bold text-neutral-900">
            {title}
          </h3>
          <div className="flex flex-1 flex-col pt-5">{children}</div>
        </>
      ) : (
        <div className="mt-1 flex flex-1 flex-col">{children}</div>
      )}
    </section>
  );
}
