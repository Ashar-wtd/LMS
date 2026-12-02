import { LearnerLink } from "@/components/trainer/reports/report-links";
import { formatShortDate } from "@/lib/format";
import { getLearnerVisits } from "@/lib/mock/reports";
import { DATE_RANGE_CRITERIA, TUTOR_CRITERION } from "@/lib/reports/criteria";
import { defineReport } from "@/lib/reports/define-report";
import type { ReportDefinition } from "@/lib/reports/types";
import type { VisitType } from "@/types/reports";

const VISIT_TYPE_LABELS: Record<VisitType, string> = {
  remote: "Remote session",
  "face-to-face": "Face-to-face visit",
};

/** The completed and planned visit reports differ only in address and title. */
function defineVisitReport(slug: string, title: string): ReportDefinition {
  return defineReport({
    slug,
    title,
    criteria: [
      {
        type: "select",
        name: "visitType",
        label: "Visit Type:",
        anyLabel: "All visit types",
        choices: Object.entries(VISIT_TYPE_LABELS).map(([value, label]) => ({
          value,
          label,
        })),
      },
      TUTOR_CRITERION,
      {
        type: "select",
        name: "cancelled",
        label: "Cancelled Filter:",
        anyLabel: "Hide Cancelled visits",
        choices: [{ value: "all", label: "Show Cancelled visits" }],
      },
      ...DATE_RANGE_CRITERIA,
    ],
    // TODO: load completed and planned visits from their own API endpoints.
    getRows: getLearnerVisits,
    getRowKey: (visit) => visit.id,
    columns: [
      {
        header: "Learner",
        value: (visit) => visit.learnerName,
        render: (visit) => (
          <LearnerLink learnerId={visit.learnerId} name={visit.learnerName} />
        ),
      },
      { header: "Tutor name", value: (visit) => visit.tutorName },
      {
        header: "Visit type",
        value: (visit) => VISIT_TYPE_LABELS[visit.visitType],
      },
      { header: "Date", value: (visit) => formatShortDate(visit.date) },
      { header: "Location", value: (visit) => visit.location },
      {
        header: "Expected Progress(%)",
        value: (visit) =>
          visit.expectedProgressPercent === null
            ? ""
            : String(visit.expectedProgressPercent),
      },
    ],
  });
}

export const completedVisitsReport = defineVisitReport(
  "completed-visits",
  "Completed visit in last 30 Days",
);

export const plannedVisitsReport = defineVisitReport(
  "planned-visits",
  "Planned visit in next 30 Days",
);
