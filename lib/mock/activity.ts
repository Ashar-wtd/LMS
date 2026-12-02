import type { ActivityEntry, ActivityFilters } from "@/types/activity";

/** Rows of the sample that link to a portfolio, as in the design. */
const ROWS_WITH_PORTFOLIO = [0, 1, 2, 6, 12];

/** Sample entries copied from the design. */
const SAMPLE_ENTRIES: ActivityEntry[] = Array.from(
  { length: 20 },
  (_, index) => ({
    id: String(index + 1),
    occurredAt: "2025-02-07T22:16:40",
    category: "Login",
    description: "JDOE62 logged in",
    portfolio: ROWS_WITH_PORTFOLIO.includes(index)
      ? { learnerId: "1", learnerName: "John wick" }
      : null,
    userName: "John doe",
  }),
);

/**
 * The signed-in user's activity inside the date range, newest first.
 * TODO: replace with a call to the activity log API.
 */
export async function getMyActivity(
  filters: ActivityFilters,
): Promise<ActivityEntry[]> {
  return SAMPLE_ENTRIES.filter((entry) => {
    const date = entry.occurredAt.slice(0, 10);

    // ISO dates sort alphabetically, so plain comparison works.
    if (filters.dateFrom && date < filters.dateFrom) return false;
    if (filters.dateTo && date > filters.dateTo) return false;
    return true;
  });
}
