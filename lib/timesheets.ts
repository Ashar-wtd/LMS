import { toCsv } from "@/lib/csv";
import { formatShortDate, formatShortDateTime } from "@/lib/format";
import type {
  CategoryTotal,
  TimesheetDateRange,
  TimesheetEntry,
  TimesheetEntryDraft,
} from "@/types/timesheets";

const MINUTE_MS = 60 * 1000;

/** The date and time an entry ended: its start plus its duration. */
export function getEntryEnd(entry: TimesheetEntry): string {
  const [date, time] = entry.startsAt.split("T");
  const [year, month, day] = date.split("-").map(Number);
  const [hours, minutes] = time.split(":").map(Number);
  const start = Date.UTC(year, month - 1, day, hours, minutes);

  // Working in UTC keeps the sum the same in every time zone.
  return new Date(start + entry.durationMinutes * MINUTE_MS)
    .toISOString()
    .slice(0, 16);
}

/** 2223 minutes becomes "37h 3m". No time at all is "None". */
export function formatDuration(minutes: number): string {
  if (minutes === 0) return "None";

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours > 0 && `${hours}h`, rest > 0 && `${rest}m`]
    .filter(Boolean)
    .join(" ");
}

/** A number of hours with at most one decimal place: 68, 25.5. */
export function formatHours(hours: number): string {
  return String(Math.round(hours * 10) / 10);
}

/** The entries that started within the range. An empty side of the range is open. */
export function filterEntries(
  entries: TimesheetEntry[],
  { dateFrom, dateTo }: TimesheetDateRange,
): TimesheetEntry[] {
  // ISO dates sort like text, so they can be compared as strings.
  return entries.filter((entry) => {
    const date = entry.startsAt.slice(0, 10);
    return (!dateFrom || date >= dateFrom) && (!dateTo || date <= dateTo);
  });
}

/** Time per category, in the order the categories first appear. */
export function getCategoryTotals(entries: TimesheetEntry[]): CategoryTotal[] {
  const totals = new Map<string, CategoryTotal>();

  for (const entry of entries) {
    const total = totals.get(entry.category) ?? {
      category: entry.category,
      offTheJobMinutes: 0,
      totalMinutes: 0,
    };
    totals.set(entry.category, {
      ...total,
      offTheJobMinutes:
        total.offTheJobMinutes +
        (entry.isOffTheJob ? entry.durationMinutes : 0),
      totalMinutes: total.totalMinutes + entry.durationMinutes,
    });
  }
  return [...totals.values()];
}

/** Off-the-job time across the entries, and the day of the most recent one. */
export function getOffTheJobActuals(entries: TimesheetEntry[]) {
  const offTheJob = entries.filter((entry) => entry.isOffTheJob);
  const lastStart = offTheJob
    .map((entry) => entry.startsAt)
    .sort()
    .at(-1);

  return {
    minutes: offTheJob.reduce((sum, entry) => sum + entry.durationMinutes, 0),
    lastActivityDate: lastStart ? lastStart.slice(0, 10) : null,
  };
}

/** The entry as the dialog shows it. */
export function toEntryDraft(entry: TimesheetEntry): TimesheetEntryDraft {
  const [startDate, startTime] = entry.startsAt.split("T");

  return {
    id: entry.id,
    description: entry.description,
    category: entry.category,
    spentBy: entry.spentBy,
    startDate,
    startTime: startTime.slice(0, 5),
    durationMinutes: String(entry.durationMinutes),
    isOffTheJob: entry.isOffTheJob,
  };
}

/** Why the entry cannot be saved yet, or `null` when it is complete. */
export function getEntryError(draft: TimesheetEntryDraft): string | null {
  const minutes = Number(draft.durationMinutes);

  if (!draft.description.trim()) return "Enter what the time was spent on.";
  if (!draft.startDate || !draft.startTime) {
    return "Enter a start date and a start time.";
  }
  if (!Number.isInteger(minutes) || minutes <= 0) {
    return "Enter the duration as a whole number of minutes.";
  }
  return null;
}

/** The entries as a CSV file, with the same columns as the table. */
export function entriesToCsv(entries: TimesheetEntry[]): string {
  return toCsv(
    [
      "Spent by",
      "Recorded by",
      "Category",
      "Date from",
      "Date to",
      "Description",
      "Time (minutes)",
      "Off-the-job",
    ],
    entries.map((entry) => [
      entry.spentBy,
      entry.recordedBy,
      entry.category,
      formatShortDateTime(entry.startsAt),
      formatShortDateTime(getEntryEnd(entry)),
      entry.description,
      String(entry.durationMinutes),
      entry.isOffTheJob ? "Yes" : "No",
    ]),
  );
}

/** A number of hours or an ISO date for a stat tile, or "Not Set" when there is none. */
export function formatOptionalValue(
  value: number | string | null,
  unset = "Not Set",
): string {
  if (value === null) return unset;
  return typeof value === "number"
    ? formatHours(value)
    : formatShortDate(value);
}
