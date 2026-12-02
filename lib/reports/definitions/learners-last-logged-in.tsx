import { LearnerLink } from "@/components/trainer/reports/report-links";
import { formatDateTimeWithSeconds } from "@/lib/format";
import { getLearnersLastLoggedIn } from "@/lib/mock/reports";
import { DATE_RANGE_CRITERIA } from "@/lib/reports/criteria";
import { defineReport } from "@/lib/reports/define-report";

export const learnersLastLoggedInReport = defineReport({
  slug: "learners-last-logged-in",
  title: "Learners Last Logged In",
  criteria: DATE_RANGE_CRITERIA,
  getRows: getLearnersLastLoggedIn,
  getRowKey: (record) => record.learnerId,
  columns: [
    {
      header: "Learner",
      value: (record) => record.learnerName,
      render: (record) => (
        <LearnerLink learnerId={record.learnerId} name={record.learnerName} />
      ),
    },
    {
      header: "Last Logged In",
      value: (record) => formatDateTimeWithSeconds(record.lastLoggedInAt),
    },
  ],
});
