import type { CalendarView, EventTone } from "@/types/calendar";

interface ToneStyle {
  /** Name shown where a colour is chosen. */
  label: string;
  /** Classes of the event's block on the time grid. */
  block: string;
  /** Classes of the dot beside the event in a list. */
  dot: string;
}

export const EVENT_TONES: Record<EventTone, ToneStyle> = {
  green: {
    label: "Green",
    block: "border-emerald-300 bg-emerald-100 text-emerald-950",
    dot: "bg-emerald-500",
  },
  red: {
    label: "Red",
    block: "border-rose-300 bg-rose-100 text-rose-950",
    dot: "bg-rose-500",
  },
  blue: {
    label: "Blue",
    block: "border-indigo-300 bg-indigo-100 text-indigo-950",
    dot: "bg-indigo-500",
  },
  purple: {
    label: "Purple",
    block: "border-violet-300 bg-violet-200 text-violet-950",
    dot: "bg-violet-500",
  },
  yellow: {
    label: "Yellow",
    block: "border-amber-300 bg-amber-100 text-amber-950",
    dot: "bg-amber-500",
  },
  "solid-red": {
    label: "Red, solid",
    block: "border-red-600 bg-red-500 text-white",
    dot: "bg-red-600",
  },
  "solid-purple": {
    label: "Purple, solid",
    block: "border-violet-700 bg-violet-600 text-white",
    dot: "bg-violet-700",
  },
};

export const CALENDAR_VIEWS: { value: CalendarView; label: string }[] = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
];

/**
 * Hours the time grid always shows, on the 24-hour clock. It grows to fit
 * any event that starts earlier or ends later.
 */
export const DEFAULT_GRID_HOURS = { start: 8, end: 19 };

/** Height of one hour on the time grid, in pixels. One minute is one pixel. */
export const HOUR_HEIGHT = 60;

/** The shortest an event is drawn, in minutes, so its name stays readable. */
export const MIN_EVENT_MINUTES = 20;
