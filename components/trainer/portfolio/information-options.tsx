import Link from "next/link";
import { ChevronRight, CircleArrowRight } from "lucide-react";
import { LearnerProfileRow } from "@/components/trainer/portfolio/learner-profile-row";
import type { PortfolioLink } from "@/config/learner-portfolio";
import type { LearnerProfile } from "@/types/learner-portfolio";

const rowClass =
  "flex items-center gap-2.5 rounded-md px-3 py-3 text-xs text-neutral-900 hover:bg-neutral-50";
const itemClass = "border-b border-neutral-200 last:border-b-0";

interface InformationOptionsProps {
  learnerName: string;
  /** Shown by a first row that opens the profile pop-up. Leave out to have no such row. */
  profile?: LearnerProfile;
  links: PortfolioLink[];
}

/** "Information & Options" panel: the learner's profile, and links to the other parts of the portfolio. */
export function InformationOptions({
  learnerName,
  profile,
  links,
}: InformationOptionsProps) {
  return (
    <section className="rounded-lg border border-neutral-200 bg-white">
      <h2 className="rounded-t-lg bg-neutral-100 px-4 py-3 text-sm font-semibold text-neutral-900">
        Information & Options
      </h2>
      <ul className="px-1 py-1">
        {profile && (
          <li className={itemClass}>
            <LearnerProfileRow
              learnerName={learnerName}
              profile={profile}
              className={rowClass}
            />
          </li>
        )}
        {links.map((link) => (
          <li key={link.href} className={itemClass}>
            <Link
              href={link.href}
              // A link that only opens a pop-up leaves the page where it is.
              scroll={!link.href.startsWith("?")}
              className={rowClass}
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
