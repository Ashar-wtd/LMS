"use client";

import { useId, useState } from "react";
import { CirclePlus, Menu, Search } from "lucide-react";
import { AddEventDialog } from "@/components/learner/calendar/add-event-dialog";
import { MiniMonth } from "@/components/learner/calendar/mini-month";
import { TimeGrid } from "@/components/learner/calendar/time-grid";
import { UpcomingEvents } from "@/components/learner/calendar/upcoming-events";
import { BackLink } from "@/components/ui/back-link";
import { smallButtonClass } from "@/components/ui/button-styles";
import { InlineSelect } from "@/components/ui/inline-select";
import { SearchField } from "@/components/ui/search-field";
import { CALENDAR_VIEWS } from "@/config/calendar";
import { formatLongDate } from "@/lib/calendar";
import {
  formatWeekRange,
  getWeekDates,
  searchEvents,
} from "@/lib/calendar-events";
import type {
  CalendarEvent,
  CalendarView,
  LearnerCalendar,
} from "@/types/calendar";

const iconButtonClass =
  "flex size-7 shrink-0 items-center justify-center rounded-full text-neutral-900 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";

interface CalendarBoardProps {
  calendar: LearnerCalendar;
  /** Where the back arrow goes: the dashboard. */
  backHref: string;
}

/**
 * The learner's calendar: a small month and what is coming up on the left,
 * and the chosen day or week, hour by hour, on the right.
 * TODO: an added event only stays on the screen. `handleAdd` is where it
 * should be sent to the API.
 */
export function CalendarBoard({ calendar, backHref }: CalendarBoardProps) {
  const sideId = useId();
  const [date, setDate] = useState(calendar.today);
  const [view, setView] = useState<CalendarView>("day");
  const [events, setEvents] = useState(calendar.events);
  const [isSideOpen, setIsSideOpen] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const days = view === "day" ? [date] : getWeekDates(date);
  const found = searchEvents(events, search);

  function handleAdd(event: Omit<CalendarEvent, "id">) {
    setEvents([...events, { ...event, id: crypto.randomUUID() }]);
    // Show the day the event is on, so it can be seen straight away.
    setDate(event.date);
  }

  function toggleSearch() {
    setIsSearchOpen(!isSearchOpen);
    setSearch("");
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink href={backHref} label="Back to dashboard" />
        <h1 className="text-xl font-bold text-neutral-900">Calendar</h1>
      </div>

      <div className="flex flex-col rounded-lg border border-neutral-200 bg-white md:flex-row">
        {isSideOpen && (
          <aside
            id={sideId}
            aria-label="Month and upcoming events"
            className="shrink-0 space-y-5 border-b border-neutral-200 p-4 md:w-56 md:border-b-0 md:border-r"
          >
            {/* Remounts when the month of the chosen day changes, to show that month. */}
            <MiniMonth
              key={date.slice(0, 7)}
              selected={date}
              onSelect={setDate}
            />
            <UpcomingEvents
              today={calendar.today}
              events={found}
              vacations={calendar.vacations}
            />
          </aside>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-3 py-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsSideOpen(!isSideOpen)}
                aria-expanded={isSideOpen}
                aria-controls={sideId}
                aria-label="Month and upcoming events"
                className={iconButtonClass}
              >
                <Menu className="size-4" aria-hidden="true" />
              </button>
              <h2
                aria-live="polite"
                className="text-2xl font-medium text-neutral-900"
              >
                {view === "day" ? formatLongDate(date) : formatWeekRange(days)}
              </h2>
              <InlineSelect
                label="View"
                hideLabel
                value={view}
                onChange={(value) => setView(value as CalendarView)}
                options={CALENDAR_VIEWS}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isSearchOpen && (
                <SearchField
                  label="Search events"
                  value={search}
                  onChange={setSearch}
                />
              )}
              <button
                type="button"
                onClick={toggleSearch}
                aria-expanded={isSearchOpen}
                aria-label="Search events"
                className={`${iconButtonClass} bg-neutral-100`}
              >
                <Search className="size-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsAdding(true)}
                className={smallButtonClass}
              >
                Add event
                <CirclePlus className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <TimeGrid days={days} events={found} />
        </div>
      </div>

      {isAdding && (
        <AddEventDialog
          date={date}
          onAdd={handleAdd}
          onClose={() => setIsAdding(false)}
        />
      )}
    </div>
  );
}
