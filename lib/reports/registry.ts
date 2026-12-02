import { dueToCompleteReport } from "@/lib/reports/definitions/due-to-complete";
import { iqaActionsReport } from "@/lib/reports/definitions/iqa-actions";
import {
  completedVisitsReport,
  plannedVisitsReport,
} from "@/lib/reports/definitions/learner-visits";
import { learnersLastLoggedInReport } from "@/lib/reports/definitions/learners-last-logged-in";
import { learnersOnTargetReport } from "@/lib/reports/definitions/learners-on-target";
import {
  learnersOnTargetOffTheJobReport,
  noOffTheJobActivityReport,
} from "@/lib/reports/definitions/off-the-job";
import { progressReviewsDueReport } from "@/lib/reports/definitions/progress-reviews-due";
import type { ReportDefinition } from "@/lib/reports/types";

/** Every report that has a page. To add one, write its definition and list it here. */
export const REPORTS: ReportDefinition[] = [
  learnersOnTargetReport,
  learnersLastLoggedInReport,
  progressReviewsDueReport,
  dueToCompleteReport,
  completedVisitsReport,
  iqaActionsReport,
  plannedVisitsReport,
  learnersOnTargetOffTheJobReport,
  noOffTheJobActivityReport,
];

export const REPORTS_BASE_PATH = "/trainer/reports";

export function getReport(slug: string): ReportDefinition | undefined {
  return REPORTS.find((report) => report.slug === slug);
}
