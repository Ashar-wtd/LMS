export interface ReportLink {
  label: string;
  href: string;
}

const report = (label: string, slug: string): ReportLink => ({
  label,
  href: `/trainer/reports/${slug}`,
});

/**
 * Reports on the Reports page, one inner list per row of cards.
 * TODO: point each `href` at the real report page.
 */
export const TRAINER_REPORT_ROWS: ReportLink[][] = [
  [
    report("Tasks Due", "tasks-due"),
    report("Learners on Target", "learners-on-target"),
    report("Learners Last Logged In", "learners-last-logged-in"),
    report("Progress Reviews Due", "progress-reviews-due"),
  ],
  [
    report("Due to Complete next 90 days", "due-to-complete"),
    report("Completed Visits in Last 30 Days", "completed-visits"),
    report("IQA Actions", "iqa-actions"),
  ],
  [
    report("Planned visit in next 30 Days", "planned-visits"),
    report(
      "Learners on Target (Off-The-Job)",
      "learners-on-target-off-the-job",
    ),
    report("No Off-The-Job Activity", "no-off-the-job-activity"),
  ],
];
