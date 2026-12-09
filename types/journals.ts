import type { Criterion, TemplateResource } from "@/types/templates";

/** Types for the learner's learning journals. Dates are "YYYY-MM-DD", times "HH:mm". */

/** Who can read a journal. The labels are in `config/journals.ts`. */
export type JournalPrivacy = "only-me" | "trainer";

/** One journal: what the learner did, when, for how long, and what they made of it. */
export interface Journal {
  id: string;
  authorName: string;
  /** The day the journal was written, which is where it sits on the timeline. */
  createdOn: string;
  title: string;
  category: string;
  /** When the activity itself happened. */
  date: string;
  startTime: string;
  durationMinutes: number;
  isOffTheJob: boolean;
  reflection: string;
  files: TemplateResource[];
  /** References of the learning activities it is linked to, e.g. "AS1". */
  activityRefs: string[];
  /** Ids of the criteria it counts towards. */
  criteriaIds: string[];
  privacy: JournalPrivacy;
}

/**
 * A journal while it is being written or edited. `id` is "" for a new one.
 * The duration is kept as typed, so its boxes can be empty meanwhile.
 */
export interface JournalDraft extends Omit<
  Journal,
  "authorName" | "createdOn" | "durationMinutes"
> {
  durationHours: string;
  durationMinutes: string;
  /** Files picked in this sitting, not uploaded yet. */
  newFiles: File[];
}

/** A learning activity a journal can be linked to. */
export interface JournalActivity {
  ref: string;
  title: string;
}

/** Everything the Learning Journals page shows and offers. */
export interface LearnerJournals {
  /** The signed-in learner, who the journals are written by. */
  learnerName: string;
  /** Newest first. */
  journals: Journal[];
  categories: string[];
  activities: JournalActivity[];
  criteria: Criterion[];
}

/** Filters of the journal list. "" means "any". */
export interface JournalFilters {
  category: string;
  dateFrom: string;
  dateTo: string;
}
