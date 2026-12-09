import { toCsv } from "@/lib/csv";
import { formatShortDate, formatTime12h } from "@/lib/format";
import { JOURNAL_PRIVACY_LABELS } from "@/config/journals";
import type { Journal, JournalDraft, JournalFilters } from "@/types/journals";

export const NO_JOURNAL_FILTERS: JournalFilters = {
  category: "",
  dateFrom: "",
  dateTo: "",
};

/** A journal with nothing filled in, on the job and private, as the design starts it. */
export const EMPTY_JOURNAL_DRAFT: JournalDraft = {
  id: "",
  title: "",
  category: "",
  date: "",
  startTime: "",
  durationHours: "",
  durationMinutes: "",
  isOffTheJob: false,
  reflection: "",
  files: [],
  newFiles: [],
  activityRefs: [],
  criteriaIds: [],
  privacy: "only-me",
};

/** A saved journal as the form holds it while it is edited. */
export function toJournalDraft(journal: Journal): JournalDraft {
  return {
    id: journal.id,
    title: journal.title,
    category: journal.category,
    date: journal.date,
    startTime: journal.startTime,
    durationHours: String(Math.floor(journal.durationMinutes / 60)),
    durationMinutes: String(journal.durationMinutes % 60),
    isOffTheJob: journal.isOffTheJob,
    reflection: journal.reflection,
    files: journal.files,
    newFiles: [],
    activityRefs: journal.activityRefs,
    criteriaIds: journal.criteriaIds,
    privacy: journal.privacy,
  };
}

/** The draft's duration in minutes, or `null` when it is not a sensible length of time. */
export function getDraftMinutes(draft: JournalDraft): number | null {
  const hours = Number(draft.durationHours || 0);
  const minutes = Number(draft.durationMinutes || 0);
  const isValid =
    Number.isInteger(hours) &&
    Number.isInteger(minutes) &&
    hours >= 0 &&
    minutes >= 0 &&
    minutes < 60;

  return isValid ? hours * 60 + minutes : null;
}

/** What is wrong with a draft, or `null` when it can be saved. */
export function getJournalError(draft: JournalDraft): string | null {
  if (!draft.title.trim()) return "Give the journal a title.";
  if (!draft.category) return "Select a category.";
  if (!draft.date) return "Pick the date of the activity.";
  if (!draft.startTime) return "Enter the time it started.";

  const minutes = getDraftMinutes(draft);
  if (minutes === null) {
    return "Enter the duration as whole hours, and minutes from 0 to 59.";
  }
  if (minutes === 0) return "Enter how long it took.";

  return null;
}

/** The journals that match every filter that is set, by the date of the activity. */
export function filterJournals(
  journals: Journal[],
  { category, dateFrom, dateTo }: JournalFilters,
): Journal[] {
  // ISO dates sort like text, so they can be compared as strings.
  return journals.filter(
    (journal) =>
      (!category || journal.category === category) &&
      (!dateFrom || journal.date >= dateFrom) &&
      (!dateTo || journal.date <= dateTo),
  );
}

/** The journals as a CSV file, one per row. */
export function journalsToCsv(journals: Journal[]): string {
  return toCsv(
    [
      "Written on",
      "Title",
      "Category",
      "Date",
      "Time started",
      "Duration (minutes)",
      "Activity type",
      "Reflection",
      "Files",
      "Learning activities",
      "Criteria",
      "Privacy",
    ],
    journals.map((journal) => [
      formatShortDate(journal.createdOn),
      journal.title,
      journal.category,
      formatShortDate(journal.date),
      formatTime12h(journal.startTime),
      String(journal.durationMinutes),
      journal.isOffTheJob ? "Off the job" : "On the job",
      journal.reflection,
      journal.files.map(({ name }) => name).join("; "),
      journal.activityRefs.join("; "),
      journal.criteriaIds.join("; "),
      JOURNAL_PRIVACY_LABELS[journal.privacy],
    ]),
  );
}
