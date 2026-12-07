import type { LearnerTimesheet, TimesheetEntry } from "@/types/timesheets";

/** The four sample rows share everything but their category and description. */
const SAMPLE_ENTRIES: [category: string, description: string][] = [
  [
    "Classroom delivery",
    "Lorem ipsum is a dummy text commonly used in graphic design",
  ],
  ["Learning Activity", "Lorem ipsum"],
  ["Competition", "Title"],
  ["Classroom delivery", "UI Design"],
];

const ENTRIES: TimesheetEntry[] = SAMPLE_ENTRIES.map(
  ([category, description], index) => ({
    id: String(index + 1),
    spentBy: "John Doe",
    recordedBy: "John Doe",
    category,
    description,
    startsAt: "2025-02-07T08:15",
    durationMinutes: 2040,
    isOffTheJob: true,
  }),
);

/**
 * Sample timesheet copied from the design. Every learner id returns the same one.
 * TODO: replace with a call to the timesheet API.
 */
export async function getLearnerTimesheet(
  learnerId: string,
): Promise<LearnerTimesheet> {
  return {
    offTheJob: {
      plannedHours: null,
      durationWeeks: null,
      contractualHoursPerWeek: null,
      expectedToDateHours: null,
      minimumHours: null,
    },
    entries: learnerId ? ENTRIES : [],
    categories: ["Classroom delivery", "Competition", "Learning Activity"],
    people: ["John Doe", "Joe Arther"],
    recorderName: "Joe Arther",
    newEntryStartsAt: "2024-12-27T10:22",
  };
}
