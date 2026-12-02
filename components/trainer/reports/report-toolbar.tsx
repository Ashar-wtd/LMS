import { Share } from "lucide-react";
import type { Page } from "@/lib/pagination";

interface ReportToolbarProps {
  page: Pick<Page<unknown>, "start" | "end" | "total">;
  /** Address that downloads the report as a file. */
  exportHref: string;
}

/** The "Showing 1 - 50 of 120 records" line with the Export button. */
export function ReportToolbar({ page, exportHref }: ReportToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-xs text-neutral-900">
        Showing {page.start} - {page.end} of {page.total} records
      </p>
      {/* A plain link, not next/link: it downloads a file. */}
      <a
        href={exportHref}
        className="inline-flex h-7 items-center gap-1.5 rounded-md bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-700"
      >
        Export
        <Share className="size-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}
