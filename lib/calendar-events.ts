import { DEFAULT_GRID_HOURS, MIN_EVENT_MINUTES } from "@/config/calendar";
import { FULL_MONTH_NAMES } from "@/lib/calendar";
import { formatDayMonthYear } from "@/lib/charts";
import { addDays, toDayNumber } from "@/lib/date";
import type { CalendarEvent } from "@/types/calendar";

const MINUTES_PER_HOUR = 60;

/** "09:30" as minutes since midnight. */
export function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * MINUTES_PER_HOUR + minutes;
}

/** The seven dates of the week a date is in, Monday first. */
export function getWeekDates(iso: string): string[] {
  // Day 0 of the count is 1 January 1970, a Thursday: three days after Monday.
  const daysSinceMonday = (toDayNumber(iso) + 3) % 7;
  const monday = addDays(iso, -daysSinceMonday);

  return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
}

/**
 * Title of a week: "06-12 January 2025" when it sits inside one month,
 * otherwise "30 Dec 2024 - 05 Jan 2025".
 */
export function formatWeekRange(dates: string[]): string {
  const first = dates[0];
  const last = dates[dates.length - 1];

  if (first.slice(0, 7) !== last.slice(0, 7)) {
    return `${formatDayMonthYear(first)} - ${formatDayMonthYear(last)}`;
  }

  const [year, month, day] = last.split("-");
  return `${first.slice(8)}-${day} ${FULL_MONTH_NAMES[Number(month) - 1]} ${year}`;
}

/** "2025-02-01" becomes "01-02": the day, then the month. */
export function formatDayAndMonth(iso: string): string {
  const [, month, day] = iso.split("-");
  return `${day}-${month}`;
}

/** Events whose title contains the search text, whatever its case. */
export function searchEvents(
  events: CalendarEvent[],
  search: string,
): CalendarEvent[] {
  const query = search.trim().toLowerCase();
  if (!query) return events;

  return events.filter((event) => event.title.toLowerCase().includes(query));
}

/** One day's events, earliest first. */
export function getEventsOn(
  events: CalendarEvent[],
  date: string,
): CalendarEvent[] {
  return events
    .filter((event) => event.date === date)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));
}

/** The first and last hour the time grid needs to show every one of the events. */
export function getGridHours(events: CalendarEvent[]): {
  start: number;
  end: number;
} {
  return events.reduce(
    (hours, event) => ({
      start: Math.min(
        hours.start,
        Math.floor(toMinutes(event.startTime) / MINUTES_PER_HOUR),
      ),
      end: Math.max(
        hours.end,
        Math.ceil(toMinutes(event.endTime) / MINUTES_PER_HOUR),
      ),
    }),
    DEFAULT_GRID_HOURS,
  );
}

/** An event with its place on a day of the time grid. */
export interface PlacedEvent {
  event: CalendarEvent;
  /** Minutes since midnight. The end is at least `MIN_EVENT_MINUTES` after the start. */
  start: number;
  end: number;
  /** Which of the side-by-side columns the event is in, counted from 0. */
  column: number;
  /** How many columns the events that overlap it are spread over. */
  columns: number;
}

/**
 * Places one day's events on the time grid. Events that overlap in time are
 * put side by side, and each run of overlapping events shares the day's width.
 */
export function placeEvents(events: CalendarEvent[]): PlacedEvent[] {
  const sorted = events
    .map((event) => {
      const start = toMinutes(event.startTime);
      return {
        event,
        start,
        end: Math.max(toMinutes(event.endTime), start + MIN_EVENT_MINUTES),
      };
    })
    // Earliest first. Of two that start together, the longer one goes first.
    .sort((a, b) => a.start - b.start || b.end - a.end);

  const placed: PlacedEvent[] = [];
  // The run of overlapping events being built: where it starts in `placed`,
  // when it ends, and when the last event of each of its columns ends.
  let runStart = 0;
  let runEnd = 0;
  let columnEnds: number[] = [];

  const closeRun = () => {
    for (let index = runStart; index < placed.length; index += 1) {
      placed[index].columns = columnEnds.length;
    }
  };

  for (const item of sorted) {
    if (item.start >= runEnd) {
      closeRun();
      runStart = placed.length;
      columnEnds = [];
    }

    // The first column that is free again, or a new one.
    const freeColumn = columnEnds.findIndex((end) => end <= item.start);
    const column = freeColumn === -1 ? columnEnds.length : freeColumn;

    columnEnds[column] = item.end;
    runEnd = Math.max(runEnd, item.end);
    placed.push({ ...item, column, columns: 1 });
  }
  closeRun();

  return placed;
}
