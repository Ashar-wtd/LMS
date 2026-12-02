import { LearnerLink } from "@/components/trainer/reports/report-links";
import { formatDateTimeWithSeconds } from "@/lib/format";
import {
  getOffTheJobInactivity,
  getOffTheJobTargets,
} from "@/lib/mock/reports";
import {
  COHORT_CRITERION,
  REPORT_GROUP_CRITERION,
  TARGET_STATUS_CHOICES,
  TUTOR_CRITERION,
  WORKPLACE_CRITERION,
} from "@/lib/reports/criteria";
import { defineReport } from "@/lib/reports/define-report";
import type { SelectCriterion } from "@/lib/reports/types";

/** Both off-the-job reports label the "any" choice "Select All". */
const selectAll = (criterion: SelectCriterion): SelectCriterion => ({
  ...criterion,
  anyLabel: "Select All",
});

const SHARED_CRITERIA = [
  REPORT_GROUP_CRITERION,
  selectAll(TUTOR_CRITERION),
  selectAll(COHORT_CRITERION),
  selectAll(WORKPLACE_CRITERION),
];

export const learnersOnTargetOffTheJobReport = defineReport({
  slug: "learners-on-target-off-the-job",
  title: "Learners on Target (Off-The-Job)",
  criteria: [
    ...SHARED_CRITERIA,
    {
      type: "select",
      name: "targetProgress",
      label: "Target Progress:",
      anyLabel: "Select All",
      choices: TARGET_STATUS_CHOICES,
    },
  ],
  getRows: getOffTheJobTargets,
  getRowKey: (record) => record.id,
  columns: [
    {
      header: "Learner",
      value: (record) => record.learnerName,
      render: (record) => (
        <LearnerLink learnerId={record.learnerId} name={record.learnerName} />
      ),
    },
    { header: "Class Name", value: (record) => record.className },
    { header: "Placement", value: (record) => record.placementName },
    {
      header: "Target OTJ Hours",
      value: (record) => String(record.targetOtjHours),
    },
    { header: "Assessor Name", value: (record) => record.tutorName },
    {
      header: "Planned OTJ Hours",
      value: (record) => String(record.plannedOtjHours),
    },
    {
      header: "Actual OTJ Hours",
      value: (record) => String(record.actualOtjHours),
    },
    {
      header: "Expected OTJ Hrs (to date)",
      value: (record) => String(record.expectedOtjHoursToDate),
    },
    { header: "Deviation", value: (record) => String(record.deviation) },
    {
      header: "Target Deviation",
      value: (record) => String(record.targetDeviation),
    },
  ],
});

export const noOffTheJobActivityReport = defineReport({
  slug: "no-off-the-job-activity",
  title: "No Off-The-Job Activity",
  criteria: [
    ...SHARED_CRITERIA,
    {
      type: "select",
      name: "status",
      label: "Status:",
      anyLabel: "Select All",
      choices: [
        { value: "over-4-weeks", label: "Over 4 weeks" },
        { value: "3-to-4-weeks", label: "3 to 4 weeks" },
        { value: "2-to-3-weeks", label: "2 to 3 weeks" },
        { value: "1-to-2-weeks", label: "1 to 2 weeks" },
        { value: "learning-break", label: "Learning Break" },
      ],
    },
  ],
  getRows: getOffTheJobInactivity,
  getRowKey: (record) => record.id,
  columns: [
    {
      header: "Learner",
      value: (record) => record.learnerName,
      render: (record) => (
        <LearnerLink learnerId={record.learnerId} name={record.learnerName} />
      ),
    },
    { header: "ULN", value: (record) => record.uln ?? "" },
    { header: "Main Learning Aim", value: (record) => record.mainLearningAim },
    { header: "Learner Status", value: (record) => record.learnerStatus },
    {
      header: "Progress /Grade",
      value: (record) => `${record.progressPercent}%`,
    },
    {
      header: "Last Learning Activity Date",
      value: (record) =>
        formatDateTimeWithSeconds(record.lastLearningActivityAt),
    },
    {
      header: "Last Learning Activity Plan Date",
      value: (record) =>
        formatDateTimeWithSeconds(record.lastLearningActivityPlanAt),
    },
    {
      header: "Last Completed Progress Review Date",
      value: (record) =>
        formatDateTimeWithSeconds(record.lastCompletedProgressReviewAt),
    },
    {
      header: "Last OTJ Activity",
      value: (record) => formatDateTimeWithSeconds(record.lastOtjActivityAt),
    },
    {
      header: "Days Since OTJ Activity",
      value: (record) => String(record.daysSinceOtjActivity),
    },
    {
      header: "Break in Learning",
      value: (record) => (record.isOnBreakInLearning ? "YES" : "NO"),
    },
  ],
});
