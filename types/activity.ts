/** One line of the signed-in user's activity log. */
export interface ActivityEntry {
  id: string;
  /** ISO date and time, "YYYY-MM-DDTHH:mm:ss". */
  occurredAt: string;
  category: string;
  description: string;
  /** The learner portfolio the entry relates to, if any. */
  portfolio: { learnerId: string; learnerName: string } | null;
  userName: string;
}

/** Date range filter. Empty strings mean "any date". Dates are "YYYY-MM-DD". */
export interface ActivityFilters {
  dateFrom: string;
  dateTo: string;
}
