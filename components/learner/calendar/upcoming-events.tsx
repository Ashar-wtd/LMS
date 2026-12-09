import {
  CalendarDays,
  PartyPopper,
  Plane,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { EVENT_TONES } from "@/config/calendar";
import { formatDayAndMonth, getEventsOn } from "@/lib/calendar-events";
import { cn } from "@/lib/cn";
import { addDays } from "@/lib/date";
import type { CalendarEvent, Vacation } from "@/types/calendar";

interface UpcomingEventsProps {
  /** The current day, "YYYY-MM-DD". "Today" and "Tomorrow" are counted from it. */
  today: string;
  events: CalendarEvent[];
  vacations: Vacation[];
}

/** What is coming up: today's and tomorrow's events, then any time away still to come. */
export function UpcomingEvents({
  today,
  events,
  vacations,
}: UpcomingEventsProps) {
  const days = [
    { title: "Today", events: getEventsOn(events, today) },
    { title: "Tomorrow", events: getEventsOn(events, addDays(today, 1)) },
  ].filter((day) => day.events.length > 0);
  // ISO dates sort like text, so they can be compared as strings.
  const comingVacations = vacations.filter(({ endDate }) => endDate >= today);

  if (days.length === 0 && comingVacations.length === 0) {
    return (
      <div>
        <h2 className="text-sm font-medium text-neutral-900">
          Upcoming events
        </h2>
        <div className="flex flex-col items-center gap-2 py-6 text-center">
          <PartyPopper className="size-8 text-amber-500" aria-hidden="true" />
          <p className="text-[11px] text-neutral-600">No upcoming events</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="sr-only">Upcoming events</h2>

      {days.map((day) => (
        <EventGroup key={day.title} title={day.title} icon={CalendarDays}>
          {day.events.map((event) => (
            <Row
              key={event.id}
              dotClass={EVENT_TONES[event.tone].dot}
              name={event.title}
              detail={event.startTime}
            />
          ))}
        </EventGroup>
      ))}

      {comingVacations.length > 0 && (
        <EventGroup title="Vacations" icon={Plane}>
          {comingVacations.map((vacation) => (
            <Row
              key={vacation.id}
              dotClass="bg-neutral-400"
              name={vacation.name}
              detail={`${formatDayAndMonth(vacation.startDate)} to ${formatDayAndMonth(vacation.endDate)}`}
            />
          ))}
        </EventGroup>
      )}
    </div>
  );
}

interface EventGroupProps {
  title: string;
  icon: LucideIcon;
  /** The group's rows. */
  children: ReactNode;
}

function EventGroup({ title, icon: Icon, children }: EventGroupProps) {
  return (
    <section>
      <h3 className="flex items-center gap-1.5 text-sm font-medium text-neutral-900">
        <Icon className="size-3.5" aria-hidden="true" />
        {title}
      </h3>
      <ul className="mt-2 space-y-1.5">{children}</ul>
    </section>
  );
}

interface RowProps {
  /** Colour of the dot before the name. */
  dotClass: string;
  name: string;
  /** Shown at the right: a time, or a range of dates. */
  detail: string;
}

function Row({ dotClass, name, detail }: RowProps) {
  return (
    <li className="flex items-center gap-1.5 text-[11px] text-neutral-900">
      <span
        aria-hidden="true"
        className={cn("size-1.5 shrink-0 rounded-full", dotClass)}
      />
      <span className="min-w-0 flex-1 truncate">{name}</span>
      <span className="shrink-0 text-neutral-600">{detail}</span>
    </li>
  );
}
