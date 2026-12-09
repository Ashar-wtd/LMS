"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  formatLongDate,
  FULL_MONTH_NAMES,
  getMonthWeeks,
  shiftMonth,
  WEEKDAYS,
} from "@/lib/calendar";
import { cn } from "@/lib/cn";

const arrowClass =
  "rounded p-0.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900";

interface MiniMonthProps {
  /** The chosen day, "YYYY-MM-DD". The month it is in is shown first. */
  selected: string;
  onSelect: (date: string) => void;
}

/** A small month for choosing the day the calendar shows. The arrows change the month. */
export function MiniMonth({ selected, onSelect }: MiniMonthProps) {
  const [view, setView] = useState(() => ({
    year: Number(selected.slice(0, 4)),
    month: Number(selected.slice(5, 7)) - 1,
  }));
  const weeks = getMonthWeeks(view.year, view.month);

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <p aria-live="polite" className="text-sm font-medium text-neutral-900">
          {FULL_MONTH_NAMES[view.month]}
          <span className="sr-only"> {view.year}</span>
        </p>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setView(shiftMonth(view, -1))}
            aria-label="Previous month"
            className={arrowClass}
          >
            <ChevronLeft className="size-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setView(shiftMonth(view, 1))}
            aria-label="Next month"
            className={arrowClass}
          >
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <table className="mt-2 w-full table-fixed border-collapse text-center text-[10px]">
        <thead>
          <tr>
            {WEEKDAYS.map((weekday) => (
              <th
                key={weekday.full}
                scope="col"
                abbr={weekday.full}
                className="pb-1 font-normal text-neutral-500"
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

                const isSelected = day.iso === selected;

                return (
                  <td key={day.iso} className="py-px">
                    <button
                      type="button"
                      onClick={() => onSelect(day.iso)}
                      aria-label={formatLongDate(day.iso)}
                      aria-pressed={isSelected}
                      className={cn(
                        "mx-auto flex size-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-900",
                        isSelected
                          ? "bg-neutral-900 font-semibold text-white"
                          : "hover:bg-neutral-200",
                        !isSelected &&
                          (day.inMonth
                            ? "text-neutral-900"
                            : "text-neutral-300"),
                      )}
                    >
                      {String(day.dayOfMonth).padStart(2, "0")}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
