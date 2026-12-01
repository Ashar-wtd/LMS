import type { DateRange } from "@/types/trainer-dashboard";

/** A range being picked. `end` is `null` until the second day is chosen. */
export interface DateSelection {
  start: string;
  end: string | null;
}

/**
 * Selection after the user picks `day` (an ISO date, "YYYY-MM-DD").
 * The first pick sets the start, the second completes the range, and a third
 * starts a new one. Picking a day before the start swaps the two.
 */
export function selectDay(
  selection: DateSelection | null,
  day: string,
): DateSelection {
  const isPickingEnd = selection !== null && selection.end === null;
  if (!isPickingEnd) return { start: day, end: null };

  // ISO dates sort alphabetically, so plain comparison works.
  return day < selection.start
    ? { start: day, end: selection.start }
    : { start: selection.start, end: day };
}

/** The finished range, or `null` while the end day is still to be picked. */
export function toDateRange(selection: DateSelection | null): DateRange | null {
  return selection?.end ? { start: selection.start, end: selection.end } : null;
}
