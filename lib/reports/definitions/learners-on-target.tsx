import { getLearnersOnTarget } from "@/lib/mock/reports";
import {
  REPORT_GROUP_CRITERION,
  TARGET_STATUS_CHOICES,
  TUTOR_CRITERION,
} from "@/lib/reports/criteria";
import { defineReport } from "@/lib/reports/define-report";
import { LEARNER_TARGET_COLUMNS } from "@/lib/reports/definitions/learner-target-columns";

export const learnersOnTargetReport = defineReport({
  slug: "learners-on-target",
  title: "Learners on Target",
  criteria: [
    REPORT_GROUP_CRITERION,
    TUTOR_CRITERION,
    {
      type: "select",
      name: "targetProgress",
      label: "Target Progress:",
      anyLabel: "Any Target",
      choices: TARGET_STATUS_CHOICES,
    },
  ],
  getRows: getLearnersOnTarget,
  getRowKey: (record) => record.id,
  columns: [
    ...LEARNER_TARGET_COLUMNS,
    {
      header: "Target Deviation",
      value: (record) => String(record.targetDeviation),
    },
  ],
});
