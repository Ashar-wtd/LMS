import {
  LearnerLink,
  ProgressBreakdownLink,
} from "@/components/trainer/reports/report-links";
import { formatShortDate } from "@/lib/format";
import type { ReportColumn } from "@/lib/reports/types";
import type { LearnerTargetRecord } from "@/types/reports";

/** Columns shared by "Learners Due to Complete" and "Learners on Target". */
export const LEARNER_TARGET_COLUMNS: ReportColumn<LearnerTargetRecord>[] = [
  {
    header: "Learner",
    value: (record) => record.learnerName,
    render: (record) => (
      <LearnerLink learnerId={record.learnerId} name={record.learnerName} />
    ),
  },
  { header: "Cohort", value: (record) => record.cohortName },
  { header: "Workplace", value: (record) => record.workplaceName },
  { header: "Tutor name", value: (record) => record.tutorName },
  {
    header: "Planned end date",
    value: (record) => formatShortDate(record.plannedEndDate),
  },
  {
    header: "Progress (click for breakdown)",
    value: (record) =>
      `Progress ${record.progressPercent}%, Target ${record.targetPercent}%`,
    render: (record) => (
      <ProgressBreakdownLink
        learnerId={record.learnerId}
        learnerName={record.learnerName}
        progressPercent={record.progressPercent}
        targetPercent={record.targetPercent}
      />
    ),
  },
  {
    header: "Actual Progress(%)",
    value: (record) => String(record.actualProgressPercent),
  },
  {
    header: "Expected Progress(%)",
    value: (record) => String(record.expectedProgressPercent),
  },
];
