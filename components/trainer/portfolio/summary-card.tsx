import type { ReactNode } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

interface SummaryCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Page the card opens, or "?…" for a pop-up on the same page. */
  href: string;
  /** The figures shown under the description. */
  children: ReactNode;
}

/** Card with an icon, a title, a short description and one or two figures. */
export function SummaryCard({
  icon: Icon,
  title,
  description,
  href,
  children,
}: SummaryCardProps) {
  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-5">
      <div className="flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100">
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-sm font-semibold text-neutral-900">
            <Link
              href={href}
              scroll={!href.startsWith("?")}
              className="hover:underline"
            >
              {title}
            </Link>
          </h2>
          <p className="mt-1 text-xs text-neutral-500">{description}</p>
        </div>
      </div>
      <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-3">{children}</dl>
    </section>
  );
}

interface SummaryFigureProps {
  label: string;
  children: ReactNode;
}

/** One labelled figure inside a SummaryCard. */
export function SummaryFigure({ label, children }: SummaryFigureProps) {
  return (
    <div>
      <dt className="text-xs text-neutral-900">{label}</dt>
      <dd className="mt-1 text-base font-semibold text-neutral-900">
        {children}
      </dd>
    </div>
  );
}
