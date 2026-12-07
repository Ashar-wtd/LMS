import {
  LearnerLink,
  ReportLink,
} from "@/components/trainer/reports/report-links";
import { getLearnerPath } from "@/config/learner-portfolio";
import { formatOptionalDate, formatShortDate } from "@/lib/format";
import { getProgressReviewsDue } from "@/lib/mock/reports";
import {
  COHORT_CRITERION,
  REPORT_GROUP_CRITERION,
  TUTOR_CRITERION,
  WORKPLACE_CRITERION,
} from "@/lib/reports/criteria";
import { defineReport } from "@/lib/reports/define-report";

export const progressReviewsDueReport = defineReport({
  slug: "progress-reviews-due",
  title: "Progress Reviews Due",
  criteria: [
    REPORT_GROUP_CRITERION,
    {
      type: "select",
      name: "learner",
      label: "Learner:",
      anyLabel: "Hide Archived",
      choices: [{ value: "all", label: "Show Archived" }],
    },
    COHORT_CRITERION,
    WORKPLACE_CRITERION,
    TUTOR_CRITERION,
    // TODO: add the completion date choices and filter by them.
    {
      type: "select",
      name: "completion",
      label: "Completion date:",
      anyLabel: "Show All",
    },
  ],
  getRows: getProgressReviewsDue,
  getRowKey: (review) => review.id,
  columns: [
    {
      header: "Learner",
      value: (review) => review.learnerName,
      render: (review) => (
        <LearnerLink learnerId={review.learnerId} name={review.learnerName} />
      ),
    },
    { header: "Tutor Name", value: (review) => review.tutorName },
    { header: "ULN", value: (review) => review.uln ?? "" },
    {
      header: "Scheduled Progress Review Date",
      value: (review) => formatShortDate(review.scheduledReviewDate),
    },
    {
      header: "Actual Progress Review Date",
      value: (review) => formatOptionalDate(review.actualReviewDate),
      render: (review) =>
        review.actualReviewDate && (
          // TODO: point this at the real progress review page.
          <ReportLink
            href={getLearnerPath(
              review.learnerId,
              `progress-reviews/${review.id}`,
            )}
          >
            {formatShortDate(review.actualReviewDate)}
          </ReportLink>
        ),
    },
    {
      header: "Tutor Signed Date",
      value: (review) => formatOptionalDate(review.tutorSignedDate),
    },
    {
      header: "Learner Signed Date",
      value: (review) => formatOptionalDate(review.learnerSignedDate),
    },
    {
      header: "Employer Signed Date",
      value: (review) => formatOptionalDate(review.employerSignedDate),
    },
  ],
});
