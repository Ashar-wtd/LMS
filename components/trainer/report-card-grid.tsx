import Link from "next/link";
import { Presentation } from "lucide-react";
import type { ReportLink } from "@/config/trainer-reports";

interface ReportCardGridProps {
  /** One inner list per row. Cards in a row share its width equally. */
  rows: ReportLink[][];
}

export function ReportCardGrid({ rows }: ReportCardGridProps) {
  return (
    <div className="space-y-3">
      {rows.map((row) => (
        <ul key={row[0].href} className="flex flex-col gap-3 lg:flex-row">
          {row.map((report) => (
            <li key={report.href} className="lg:flex-1">
              <Link
                href={report.href}
                className="flex h-full items-center gap-3 rounded-xl bg-neutral-100 p-5 text-sm font-bold text-neutral-900 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-neutral-200">
                  <Presentation className="size-4" aria-hidden="true" />
                </span>
                {report.label}
              </Link>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
