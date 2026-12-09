import type {
  CalendarEvent,
  EventTone,
  LearnerCalendar,
} from "@/types/calendar";

/** The day the sample is built around. */
const SAMPLE_TODAY = "2025-01-01";

let nextId = 1;

const event = (
  date: string,
  startTime: string,
  endTime: string,
  title: string,
  tone: EventTone,
  description?: string,
): CalendarEvent => ({
  id: String(nextId++),
  title,
  date,
  startTime,
  endTime,
  tone,
  description,
});

/** Sample events laid out like the design: a full day, and a week around it. */
const EVENTS: CalendarEvent[] = [
  event("2024-12-30", "09:00", "09:20", "Daily Standup", "green"),
  event("2024-12-30", "10:00", "10:20", "Induction Call", "green"),
  event("2024-12-30", "10:20", "10:40", "Portfolio Check", "purple"),
  event("2024-12-30", "10:40", "11:00", "Reading Time", "yellow"),

  event("2024-12-31", "09:00", "09:20", "Daily Standup", "green"),
  event("2024-12-31", "10:00", "10:30", "Tutor Catch-up", "blue"),
  event("2024-12-31", "10:30", "11:00", "Budget Review", "red"),
  event("2024-12-31", "11:30", "13:30", "Workshop", "blue"),
  event("2024-12-31", "14:30", "15:30", "Study Group", "green"),

  event("2025-01-01", "08:00", "09:00", "Daily Standup", "green"),
  event("2025-01-01", "09:00", "09:30", "Budget Review", "red"),
  event("2025-01-01", "10:30", "11:00", "Sasha Jay 121", "blue"),
  event("2025-01-01", "11:30", "13:30", "Web Team Progress Update", "purple"),
  event("2025-01-01", "14:00", "14:20", "Social team briefing", "red"),
  event("2025-01-01", "14:20", "14:40", "Design Review", "yellow"),
  event("2025-01-01", "14:40", "15:00", "Tutor Catch-up", "green"),
  event("2025-01-01", "15:00", "16:00", "Portfolio Workshop", "yellow"),

  event("2025-01-02", "09:00", "09:20", "Daily Standup", "green"),
  event(
    "2025-01-02",
    "11:30",
    "14:30",
    "Progress Review",
    "solid-red",
    "With your primary trainer",
  ),
  event("2025-01-02", "14:30", "15:00", "Tech Standup", "purple"),
  event("2025-01-02", "15:00", "16:00", "Developer Progress", "blue"),

  event("2025-01-03", "09:00", "09:20", "Daily Standup", "green"),
  event("2025-01-03", "17:00", "18:00", "Team Drinks", "solid-purple"),
];

/**
 * A learner's calendar. Every learner gets the same sample.
 * TODO: replace with a call to the calendar API for `learnerId`. `today`
 * should then be the current date, not the day the sample is built around.
 */
export async function getLearnerCalendar(
  learnerId: string,
): Promise<LearnerCalendar> {
  void learnerId;

  return {
    today: SAMPLE_TODAY,
    events: EVENTS,
    vacations: [
      {
        id: "1",
        name: "Bahamas",
        startDate: "2025-02-01",
        endDate: "2025-02-10",
      },
    ],
  };
}
