import type { JournalPrivacy } from "@/types/journals";

/** Who can read a journal, in the order the choice lists them. */
export const JOURNAL_PRIVACY_LABELS: Record<JournalPrivacy, string> = {
  "only-me": "Only me",
  trainer: "Me and my trainer",
};

/** What the question mark beside the reflection box explains. */
export const REFLECTION_HELP =
  "Write what you did, what you learned from it, and what you would do differently next time.";
