import type {
  ReportCriteriaValues,
  ReportDefinition,
} from "@/lib/reports/types";
import { getParam, type SearchParams } from "@/lib/search-params";

/** The report's criteria as found in the URL. Other parameters are ignored. */
export function readCriteria(
  report: ReportDefinition,
  params: SearchParams,
): ReportCriteriaValues {
  return Object.fromEntries(
    report.criteria.map(({ name }) => [name, getParam(params, name)]),
  );
}
