"use client";

import { useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getMonthWeeks } from "@/lib/calendar";
import { cn } from "@/lib/cn";
import { selectDay, toDateRange, type DateSelection } from "@/lib/date-range";
import type { DateRange } from "@/types/trainer-dashboard";

const WEEKDAYS = [
  { short: "Mo", full: "Monday" },
  { short: "Tu", full: "Tuesday" },
  { short: "We", full: "Wednesday" },
  { short: "Th", full: "Thursday" },
  { short: "Fr", full: "Friday" },
  { short: "Sa", full: "Saturday" },
  { short: "Su", full: "Sunday" },
];

const MONTHS = [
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

interface MonthView {
  year: number;
  /** Zero-based: 0 is January. */
  month: number;
}

interface VisitCalendarProps {
  /** Month shown first. Defaults to the current month. */
  initialMonth?: MonthView;
  /** Range selected when the calendar first renders. */
  defaultRange?: DateRange | null;
  /** Called each time the user finishes picking a range. */
  onRangeChange?: (range: DateRange) => void;
}

/** "2025-05-22" becomes "22 May 2025". */
function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

/** The month `offset` months away from `view`. */
function shiftMonth(view: MonthView, offset: number): MonthView {
  const shifted = new Date(Date.UTC(view.year, view.month + offset, 1));
  return { year: shifted.getUTCFullYear(), month: shifted.getUTCMonth() };
}

const subscribeToNothing = () => () => {};

/** Current month as "YYYY-M" in the browser's time zone. */
function getCurrentMonthKey(): string {
  const today = new Date();
  return `${today.getFullYear()}-${today.getMonth()}`;
}

/**
 * The current month, read in the browser only. It is `null` while rendering on
 * the server, which avoids a mismatch between the server's date and the user's.
 */
function useCurrentMonth(): MonthView | null {
  const key = useSyncExternalStore(
    subscribeToNothing,
    getCurrentMonthKey,
    () => null,
  );
  if (!key) return null;

  const [year, month] = key.split("-").map(Number);
  return { year, month };
}

export function VisitCalendar({
  initialMonth,
  defaultRange = null,
  onRangeChange,
}: VisitCalendarProps) {
  const currentMonth = useCurrentMonth();
  const [selectedMonth, setSelectedMonth] = useState(initialMonth ?? null);
  const [selection, setSelection] = useState<DateSelection | null>(
    defaultRange,
  );
  const view = selectedMonth ?? currentMonth;

  // Only on the server, when no initial month was given.
  if (!view) return <div aria-hidden="true" className="h-72" />;

  const weeks = getMonthWeeks(view.year, view.month);

  function handleDayClick(iso: string) {
    const next = selectDay(selection, iso);
    setSelection(next);

    const range = toDateRange(next);
    if (range) onRangeChange?.(range);
  }

  const selectionSummary = !selection
    ? "No dates selected."
    : selection.end
      ? `Selected ${formatDate(selection.start)} to ${formatDate(selection.end)}.`
      : `Start date ${formatDate(selection.start)}. Choose an end date.`;

  const navButtonClass =
    "rounded-md p-1 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900";

  return (
    <div>
      <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
        <p aria-live="polite" className="text-base font-bold text-neutral-900">
          {MONTHS[view.month]} {view.year}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSelectedMonth(shiftMonth(view, -1))}
            aria-label="Previous month"
            className={navButtonClass}
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setSelectedMonth(shiftMonth(view, 1))}
            aria-label="Next month"
            className={navButtonClass}
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <table className="mt-4 w-full table-fixed border-collapse text-center text-xs">
        <thead>
          <tr>
            {WEEKDAYS.map((weekday) => (
              <th
                key={weekday.short}
                scope="col"
                abbr={weekday.full}
                className="pb-2 font-semibold text-neutral-900"
              >
                {weekday.short}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, weekIndex) => (
            <tr key={weekIndex}>
              {week.map((day, dayIndex) => {
                if (!day) return <td key={dayIndex} />;

                const isStart = day.iso === selection?.start;
                // While only the start is picked, it is also the end.
                const isEnd = day.iso === (selection?.end ?? selection?.start);
                const isSelected = isStart || isEnd;
                // ISO dates sort alphabetically, so plain comparison works.
                const inRange =
                  !!selection?.end &&
                  day.iso >= selection.start &&
                  day.iso <= selection.end;

                return (
                  <td
                    key={day.iso}
                    className={cn(
                      "py-0.5",
                      inRange && "bg-neutral-100",
                      inRange && isStart && "rounded-l-full",
                      inRange && isEnd && "rounded-r-full",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => handleDayClick(day.iso)}
                      aria-label={formatDate(day.iso)}
                      aria-pressed={isSelected}
                      className={cn(
                        "mx-auto flex size-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900",
                        isSelected
                          ? "bg-neutral-900 font-semibold text-white"
                          : "hover:bg-neutral-200",
                        !isSelected &&
                          (day.inMonth
                            ? "text-neutral-800"
                            : "text-neutral-300"),
                      )}
                    >
                      {day.dayOfMonth}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <p aria-live="polite" className="sr-only">
        {selectionSummary}
      </p>
    </div>
  );
}
