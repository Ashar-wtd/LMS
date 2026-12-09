/** Colours an event can be drawn in. See `EVENT_TONES` in config/calendar.ts. */
export type EventTone =
  "green" | "red" | "blue" | "purple" | "yellow" | "solid-red" | "solid-purple";

/** Something in the learner's calendar that starts and ends on one day. */
export interface CalendarEvent {
  id: string;
  title: string;
  /** ISO date, "YYYY-MM-DD". */
  date: string;
  /** 24-hour times, "HH:mm". */
  startTime: string;
  endTime: string;
  tone: EventTone;
  /** Shown inside the event when it is tall enough. */
  description?: string;
}

/** Time away that covers whole days. */
export interface Vacation {
  id: string;
  name: string;
  /** ISO dates, "YYYY-MM-DD". */
  startDate: string;
  endDate: string;
}

export interface LearnerCalendar {
  /** The day the calendar opens on, "YYYY-MM-DD". */
  today: string;
  events: CalendarEvent[];
  vacations: Vacation[];
}

export type CalendarView = "day" | "week";
