export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
export const DEFAULT_PAGE_SIZE = 50;

export interface Page<T> {
  items: T[];
  /** Number of records across all pages. */
  total: number;
  /** Position of the first and last record on this page, counting from 1. */
  start: number;
  end: number;
  page: number;
  pageCount: number;
}

/** A page size from the URL, falling back to the default when it is not an allowed size. */
export function parsePageSize(value: string): number {
  const size = Number(value);
  return PAGE_SIZE_OPTIONS.includes(size) ? size : DEFAULT_PAGE_SIZE;
}

/** A page number from the URL, falling back to 1 when it is not a positive whole number. */
export function parsePageNumber(value: string): number {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

/** One page of `items`. A page number past the end gives the last page. */
export function paginate<T>(
  items: T[],
  page: number,
  pageSize: number,
): Page<T> {
  const total = items.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, pageCount);
  const offset = (currentPage - 1) * pageSize;
  const pageItems = items.slice(offset, offset + pageSize);

  return {
    items: pageItems,
    total,
    start: total === 0 ? 0 : offset + 1,
    end: offset + pageItems.length,
    page: currentPage,
    pageCount,
  };
}

/** Placeholder for a run of skipped page numbers. */
export const PAGE_GAP = "gap";

/**
 * Page numbers to show in a numbered pager, with PAGE_GAP where numbers are
 * skipped. It keeps the first page, the last two and the pages around the
 * current one: on page 1 of 68 that is 1, 2, 3, gap, 67, 68.
 */
export function getPageItems(
  current: number,
  pageCount: number,
): (number | typeof PAGE_GAP)[] {
  const wanted = [
    1,
    current - 1,
    current,
    current + 1,
    pageCount - 1,
    pageCount,
  ];
  // Near the start, show the first three so the row does not look sparse.
  if (current <= 2) wanted.push(2, 3);

  const pages = [...new Set(wanted)]
    .filter((page) => page >= 1 && page <= pageCount)
    .sort((a, b) => a - b);

  return pages.flatMap((page, index) => {
    const previous = pages[index - 1];
    return previous !== undefined && page - previous > 1
      ? [PAGE_GAP, page]
      : [page];
  });
}
