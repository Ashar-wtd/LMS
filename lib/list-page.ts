import { parsePageNumber, parsePageSize } from "@/lib/pagination";
import { getParam, type SearchParams } from "@/lib/search-params";

/** Paging and search values that every list page reads from the URL. */
export function readListParams(params: SearchParams) {
  return {
    search: getParam(params, "q"),
    pageSize: parsePageSize(getParam(params, "pageSize")),
    pageNumber: parsePageNumber(getParam(params, "page")),
  };
}

/** Builds links to other pages of a list, keeping the current filters. */
export function createPageHref(
  basePath: string,
  query: Record<string, string>,
): (pageNumber: number) => string {
  return (pageNumber) =>
    `${basePath}?${new URLSearchParams({ ...query, page: String(pageNumber) })}`;
}
