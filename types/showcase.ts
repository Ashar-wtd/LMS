/** A signed-off learning activity that can go into the portfolio showcase. */
export interface ShowcaseActivity {
  id: string;
  /** Short reference, e.g. "AS1". It is also how the activity's page is found. */
  ref: string;
  /** ISO date, "YYYY-MM-DD". */
  assessmentDate: string;
  title: string;
  /** Learning activity method, e.g. "Assignment". */
  method: string;
  /** ISO dates and times, "YYYY-MM-DDTHH:mm". */
  trainerSignedAt: string;
  learnerSignedAt: string;
  evidenceSizeMb: number;
  /** True while a requested download is waiting in the queue. */
  hasPendingRequest: boolean;
}
