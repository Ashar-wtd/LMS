import { EVENT_TONES, HOUR_HEIGHT } from "@/config/calendar";
import { formatLongDate, WEEKDAYS } from "@/lib/calendar";
import {
  getEventsOn,
  getGridHours,
  placeEvents,
  type PlacedEvent,
} from "@/lib/calendar-events";
import { cn } from "@/lib/cn";
import type { CalendarEvent } from "@/types/calendar";

const MINUTES_PER_HOUR = 60;
/** How many pixels one minute takes on the grid. */
const MINUTE_HEIGHT = HOUR_HEIGHT / MINUTES_PER_HOUR;
/** An event at least this tall has room for its description under its name. */
const ROOMY_EVENT_MINUTES = 60;
/** Monday-first position of Saturday. It and Sunday are shaded. */
const SATURDAY = 5;

const gutterClass = "w-12 shrink-0";

interface TimeGridProps {
  /** The days to show, "YYYY-MM-DD": one for the day view, a whole week for the week view. */
  days: string[];
  /** Every event. Only those on the days shown are drawn. */
  events: CalendarEvent[];
}

/**
 * The hours of one day, or of a week's days side by side, with each event
 * drawn where it starts and as tall as it lasts.
 */
export function TimeGrid({ days, events }: TimeGridProps) {
  const isWeek = days.length > 1;
  const shown = days.map((date) => ({
    date,
    events: placeEvents(getEventsOn(events, date)),
  }));
  const hours = getGridHours(shown.flatMap((day) => day.events.map(toEvent)));
  const hourCount = hours.end - hours.start;
  const hourLabels = Array.from(
    { length: hourCount + 1 },
    (_, index) => `${String(hours.start + index).padStart(2, "0")}:00`,
  );

  return (
    <div className="overflow-x-auto">
      <div className={cn(isWeek && "min-w-[44rem]")}>
        {isWeek && (
          <div aria-hidden="true" className="flex border-b border-neutral-200">
            <div className={gutterClass} />
            {days.map((date, index) => (
              <p
                key={date}
                className={cn(
                  "flex-1 border-l border-neutral-200 py-1.5 text-center text-[11px] text-neutral-900",
                  index >= SATURDAY && "bg-neutral-100",
                )}
              >
                {WEEKDAYS[index].full.slice(0, 3)}{" "}
                <span className="text-neutral-500">{date.slice(8)}</span>
              </p>
            ))}
          </div>
        )}

        <div className="flex">
          <ol aria-hidden="true" className={cn(gutterClass, "relative")}>
            {hourLabels.map((label, hourIndex) => (
              // Each label is centred on its line: the grid starts 12px down,
              // and a label is 12px tall.
              <li
                key={label}
                className="absolute right-2 text-[10px] leading-3 text-neutral-900"
                style={{ top: hourIndex * HOUR_HEIGHT + 6 }}
              >
                {label}
              </li>
            ))}
          </ol>

          {shown.map((day, index) => (
            <section
              key={day.date}
              className={cn(
                "min-w-0 flex-1 border-l border-neutral-200 pt-3",
                isWeek && index >= SATURDAY && "bg-neutral-100",
              )}
            >
              <h3 className="sr-only">{formatLongDate(day.date)}</h3>
              <div
                className="relative"
                style={{ height: hourCount * HOUR_HEIGHT + 12 }}
              >
                {hourLabels.map((label, hourIndex) => (
                  <div
                    key={label}
                    aria-hidden="true"
                    className="absolute inset-x-0 border-t border-neutral-200"
                    style={{ top: hourIndex * HOUR_HEIGHT }}
                  />
                ))}

                {day.events.length === 0 ? (
                  <p className="sr-only">No events</p>
                ) : (
                  <ol>
                    {day.events.map((placed) => (
                      <EventBlock
                        key={placed.event.id}
                        placed={placed}
                        gridStart={hours.start * MINUTES_PER_HOUR}
                      />
                    ))}
                  </ol>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function toEvent(placed: PlacedEvent): CalendarEvent {
  return placed.event;
}

interface EventBlockProps {
  placed: PlacedEvent;
  /** The time at the top of the grid, in minutes since midnight. */
  gridStart: number;
}

function EventBlock({ placed, gridStart }: EventBlockProps) {
  const { event, start, end, column, columns } = placed;
  const isRoomy = end - start >= ROOMY_EVENT_MINUTES;

  return (
    <li
      className="absolute p-px"
      style={{
        top: (start - gridStart) * MINUTE_HEIGHT,
        height: (end - start) * MINUTE_HEIGHT,
        left: `${(column / columns) * 100}%`,
        width: `${100 / columns}%`,
      }}
    >
      <div
        title={`${event.title}, ${event.startTime} to ${event.endTime}`}
        className={cn(
          "h-full overflow-hidden rounded border px-1.5 text-[10px] leading-4",
          EVENT_TONES[event.tone].block,
        )}
      >
        <p className="flex justify-between gap-2 font-medium">
          <span className="truncate">{event.title}</span>
          <span className="shrink-0">
            {event.startTime}
            <span className="sr-only"> to {event.endTime}</span>
          </span>
        </p>
        {isRoomy && event.description && (
          <p className="mt-0.5">{event.description}</p>
        )}
      </div>
    </li>
  );
}
