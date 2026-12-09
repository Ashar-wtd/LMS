export const FULL_MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Days of the week, Monday first. */
export const WEEKDAYS = [
  { short: "Mo", full: "Monday" },
  { short: "Tu", full: "Tuesday" },
  { short: "We", full: "Wednesday" },
  { short: "Th", full: "Thursday" },
  { short: "Fr", full: "Friday" },
  { short: "Sa", full: "Saturday" },
  { short: "Su", full: "Sunday" },
];

/** A month of a year. `month` is zero-based: 0 is January. */
export interface MonthView {
  year: number;
  month: number;
}

/** The month `offset` months away from `view`. */
export function shiftMonth(view: MonthView, offset: number): MonthView {
  const shifted = new Date(Date.UTC(view.year, view.month + offset, 1));
  return { year: shifted.getUTCFullYear(), month: shifted.getUTCMonth() };
}

/** "2025-05-22" becomes "22 May 2025". */
export function formatLongDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  return `${day} ${FULL_MONTH_NAMES[Number(month) - 1]} ${year}`;
}

export interface CalendarDay {
  /** ISO date, "YYYY-MM-DD". */
  iso: string;
  dayOfMonth: number;
  /** False for days of the next month that fill the last week. */
  inMonth: boolean;
}

function toIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Weeks of a month for a Monday-first calendar.
 * Days before the 1st are `null`. Days after the last day complete the final week.
 * `month` is zero-based (0 is January).
 */
export function getMonthWeeks(
  year: number,
  month: number,
): (CalendarDay | null)[][] {
  const firstDay = new Date(Date.UTC(year, month, 1));
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  // getUTCDay() is 0 for Sunday. Shift so that Monday is 0.
  const leadingBlanks = (firstDay.getUTCDay() + 6) % 7;

  const cells: (CalendarDay | null)[] = Array.from(
    { length: leadingBlanks },
    () => null,
  );

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({
      iso: toIso(new Date(Date.UTC(year, month, day))),
      dayOfMonth: day,
      inMonth: true,
    });
  }

  for (let day = 1; cells.length % 7 !== 0; day += 1) {
    cells.push({
      iso: toIso(new Date(Date.UTC(year, month + 1, day))),
      dayOfMonth: day,
      inMonth: false,
    });
  }

  const weeks: (CalendarDay | null)[][] = [];
  for (let index = 0; index < cells.length; index += 7) {
    weeks.push(cells.slice(index, index + 7));
  }
  return weeks;
}
