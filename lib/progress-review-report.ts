import { getParam, type SearchParams } from "@/lib/search-params";
import type { ProgressReviewFilters } from "@/types/reports";

/** Value of the "Learner" dropdown that includes archived learners. */
export const SHOW_ARCHIVED_VALUE = "all";

/** The report criteria held in the URL's query string. */
export function parseProgressReviewFilters(
  params: SearchParams,
): ProgressReviewFilters {
  return {
    reportGroupId: getParam(params, "reportGroup"),
    cohortId: getParam(params, "cohort"),
    workplaceId: getParam(params, "workplace"),
    tutorId: getParam(params, "tutor"),
    showArchived: getParam(params, "learner") === SHOW_ARCHIVED_VALUE,
  };
}

/** The same criteria as query parameters, for building links. */
export function toProgressReviewQuery(
  filters: ProgressReviewFilters,
): Record<string, string> {
  return {
    reportGroup: filters.reportGroupId,
    learner: filters.showArchived ? SHOW_ARCHIVED_VALUE : "",
    cohort: filters.cohortId,
    workplace: filters.workplaceId,
    tutor: filters.tutorId,
  };
}
