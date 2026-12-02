import Link from "next/link";
import type { Page } from "@/lib/pagination";

interface ReportPaginationProps {
  page: Pick<Page<unknown>, "page" | "pageCount">;
  /** Builds the link to a page number, keeping the current filters. */
  getHref: (page: number) => string;
}

const linkClass =
  "rounded-md border border-neutral-200 px-3 py-1 text-xs text-neutral-900 hover:bg-neutral-100";

/** Previous and Next links. Renders nothing when everything fits on one page. */
export function ReportPagination({ page, getHref }: ReportPaginationProps) {
  if (page.pageCount <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-end gap-3"
    >
      {page.page > 1 && (
        <Link href={getHref(page.page - 1)} className={linkClass}>
          Previous
        </Link>
      )}
      <span className="text-xs text-neutral-600">
        Page {page.page} of {page.pageCount}
      </span>
      {page.page < page.pageCount && (
        <Link href={getHref(page.page + 1)} className={linkClass}>
          Next
        </Link>
      )}
    </nav>
  );
}
