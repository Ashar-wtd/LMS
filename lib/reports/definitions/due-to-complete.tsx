import { getLearnersDueToComplete } from "@/lib/mock/reports";
import {
  DATE_RANGE_CRITERIA,
  REPORT_GROUP_CRITERION,
  TUTOR_CRITERION,
} from "@/lib/reports/criteria";
import { defineReport } from "@/lib/reports/define-report";
import { LEARNER_TARGET_COLUMNS } from "@/lib/reports/definitions/learner-target-columns";

export const dueToCompleteReport = defineReport({
  slug: "due-to-complete",
  title: "Learners Due to Complete next 90 days",
  criteria: [REPORT_GROUP_CRITERION, TUTOR_CRITERION, ...DATE_RANGE_CRITERIA],
  getRows: getLearnersDueToComplete,
  getRowKey: (record) => record.id,
  columns: LEARNER_TARGET_COLUMNS,
});
