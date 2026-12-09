import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, CircleArrowRight } from "lucide-react";

/** Look of one row. Use it for a row passed in as `firstRow`. */
export const optionRowClass =
  "flex items-center gap-2.5 rounded-md px-3 py-3 text-xs text-neutral-900 hover:bg-neutral-50";
const itemClass = "border-b border-neutral-200 last:border-b-0";

interface OptionsPanelProps {
  title: string;
  links: { label: string; href: string }[];
  /** A row placed before the links, for one that is not a plain link. */
  firstRow?: ReactNode;
}

/** A panel with a grey title and a list of links, each with an arrow at both ends. */
export function OptionsPanel({ title, links, firstRow }: OptionsPanelProps) {
  return (
    <section className="rounded-lg border border-neutral-200 bg-white">
      <h2 className="rounded-t-lg bg-neutral-100 px-4 py-3 text-sm font-semibold text-neutral-900">
        {title}
      </h2>
      <ul className="px-1 py-1">
        {firstRow && <li className={itemClass}>{firstRow}</li>}
        {links.map((link) => (
          <li key={link.href} className={itemClass}>
            <Link
              href={link.href}
              // A link that only opens a pop-up leaves the page where it is.
              scroll={!link.href.startsWith("?")}
              className={optionRowClass}
            >
              <CircleArrowRight
                className="size-4 shrink-0"
                aria-hidden="true"
              />
              <span className="flex-1">{link.label}</span>
              <ChevronRight
                className="size-3.5 shrink-0 text-neutral-400"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
