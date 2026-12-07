import Link from "next/link";
import { cn } from "@/lib/cn";
import { getPageItems, PAGE_GAP, type Page } from "@/lib/pagination";

interface NumberedPaginationProps {
  page: Pick<Page<unknown>, "page" | "pageCount">;
  /** Builds the link to a page number, keeping the current filters. */
  getHref: (page: number) => string;
}

/** Row of page numbers: 1 2 3 … 67 68. Renders nothing when there is one page. */
export function NumberedPagination({ page, getHref }: NumberedPaginationProps) {
  if (page.pageCount <= 1) return null;

  return (
    <nav aria-label="Pagination">
      <ul className="flex flex-wrap items-center gap-1 text-xs">
        {getPageItems(page.page, page.pageCount).map((item, index) => {
          if (item === PAGE_GAP) {
            return (
              <li
                key={`gap-${index}`}
                aria-hidden="true"
                className="px-2 text-neutral-500"
              >
                …
              </li>
            );
          }

          const isCurrent = item === page.page;

          return (
            <li key={item}>
              <Link
                href={getHref(item)}
                aria-label={`Page ${item}`}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "flex h-7 min-w-7 items-center justify-center rounded-md px-2",
                  isCurrent
                    ? "bg-neutral-900 font-semibold text-white"
                    : "text-neutral-900 hover:bg-neutral-100",
                )}
              >
                {item}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
