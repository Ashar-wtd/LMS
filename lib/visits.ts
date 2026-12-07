import { formatShortDate } from "@/lib/format";
import { getParam, type SearchParams } from "@/lib/search-params";
import type { VisitType } from "@/types/reports";
import type { ScheduledVisit, VisitFilters } from "@/types/visits";

export const VISIT_TYPE_LABELS: Record<VisitType, string> = {
  "face-to-face": "Face to face",
  remote: "Remote",
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** A date from the URL, or "" when it is missing or not a date. */
function readDate(params: SearchParams, key: string): string {
  const value = getParam(params, key);
  return ISO_DATE.test(value) ? value : "";
}

/** The Visits page filters, read from the URL. Unknown values are ignored. */
export function readVisitFilters(params: SearchParams): VisitFilters {
  const visitType = getParam(params, "visitType");

  return {
    dateFrom: readDate(params, "dateFrom"),
    dateTo: readDate(params, "dateTo"),
    visitType: visitType in VISIT_TYPE_LABELS ? (visitType as VisitType) : "",
  };
}

/** "27/02/2025 00:00 - 00:00" */
export function formatVisitTime(visit: ScheduledVisit): string {
  return `${formatShortDate(visit.date)} ${visit.startTime} - ${visit.endTime}`;
}
