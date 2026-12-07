import Link from "next/link";
import { ChevronRight, CircleArrowRight } from "lucide-react";
import type { PortfolioLink } from "@/config/learner-portfolio";

interface InformationOptionsProps {
  links: PortfolioLink[];
}

/** "Information & Options" panel: links to the other parts of the portfolio. */
export function InformationOptions({ links }: InformationOptionsProps) {
  return (
    <section className="rounded-lg border border-neutral-200 bg-white">
      <h2 className="rounded-t-lg bg-neutral-100 px-4 py-3 text-sm font-semibold text-neutral-900">
        Information & Options
      </h2>
      <ul className="px-1 py-1">
        {links.map((link) => (
          <li
            key={link.href}
            className="border-b border-neutral-200 last:border-b-0"
          >
            <Link
              href={link.href}
              className="flex items-center gap-2.5 rounded-md px-3 py-3 text-xs text-neutral-900 hover:bg-neutral-50"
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
