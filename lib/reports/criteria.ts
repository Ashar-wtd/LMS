import type {
  ReportCriteriaValues,
  ReportCriterion,
  SelectCriterion,
} from "@/lib/reports/types";
import type { ReportRecordBase } from "@/types/reports";

/** Criteria used by several reports. Each report picks the ones it needs. */
export const REPORT_GROUP_CRITERION: SelectCriterion = {
  type: "select",
  name: "reportGroup",
  label: "Report Groups:",
  anyLabel: "Select report group",
  choicesFrom: "reportGroups",
};

export const TUTOR_CRITERION: SelectCriterion = {
  type: "select",
  name: "tutor",
  label: "Tutor:",
  anyLabel: "All Tutors",
  choicesFrom: "tutors",
};

export const COHORT_CRITERION: SelectCriterion = {
  type: "select",
  name: "cohort",
  label: "Cohort:",
  anyLabel: "Show All",
  choicesFrom: "cohorts",
};

export const WORKPLACE_CRITERION: SelectCriterion = {
  type: "select",
  name: "workplace",
  label: "Workplace:",
  anyLabel: "Select a workplace",
  choicesFrom: "workplaces",
};

export const DATE_RANGE_CRITERIA: ReportCriterion[] = [
  { type: "date", name: "dateFrom", label: "Date from" },
  { type: "date", name: "dateTo", label: "Date to" },
];

export const TARGET_STATUS_CHOICES = [
  { value: "behind", label: "Behind target" },
  { value: "on-target", label: "On target" },
  { value: "ahead", label: "Ahead of target" },
];

/**
 * True when the date part of `iso` is inside the dateFrom/dateTo criteria.
 * A missing end of the range is treated as open.
 */
export function isWithinDateRange(
  iso: string,
  criteria: ReportCriteriaValues,
): boolean {
  const date = iso.slice(0, 10);

  // ISO dates sort alphabetically, so plain comparison works.
  if (criteria.dateFrom && date < criteria.dateFrom) return false;
  if (criteria.dateTo && date > criteria.dateTo) return false;
  return true;
}

/** True when the record matches the report group, tutor, cohort and workplace criteria that are set. */
export function matchesSharedCriteria(
  record: ReportRecordBase,
  criteria: ReportCriteriaValues,
): boolean {
  return (
    (!criteria.reportGroup || record.reportGroupId === criteria.reportGroup) &&
    (!criteria.tutor || record.tutorId === criteria.tutor) &&
    (!criteria.cohort || record.cohortId === criteria.cohort) &&
    (!criteria.workplace || record.workplaceId === criteria.workplace)
  );
}
