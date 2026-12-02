import { ReportLink } from "@/components/trainer/reports/report-links";
import { getIqaActions } from "@/lib/mock/reports";
import { DATE_RANGE_CRITERIA } from "@/lib/reports/criteria";
import { defineReport } from "@/lib/reports/define-report";

export const iqaActionsReport = defineReport({
  slug: "iqa-actions",
  title: "IQA Action",
  criteria: DATE_RANGE_CRITERIA,
  getRows: getIqaActions,
  getRowKey: (action) => action.id,
  columns: [
    {
      header: "Action Description",
      value: (action) => action.description,
      render: (action) => (
        // TODO: point this at the page that lists where the action was used.
        <ReportLink href={`/trainer/reports/iqa-actions/${action.id}`}>
          {action.description}
        </ReportLink>
      ),
    },
    { header: "Times Used", value: (action) => String(action.timesUsed) },
  ],
});
