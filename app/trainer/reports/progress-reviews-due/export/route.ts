import type { NextRequest } from "next/server";
import { toCsv } from "@/lib/csv";
import { formatShortDate } from "@/lib/format";
import { getProgressReviewsDue } from "@/lib/mock/reports";
import { parseProgressReviewFilters } from "@/lib/progress-review-report";

const formatDate = (iso: string | null) => (iso ? formatShortDate(iso) : "");

/** Downloads every record that matches the chosen criteria as a CSV file. */
export async function GET(request: NextRequest) {
  const params = Object.fromEntries(request.nextUrl.searchParams);
  const reviews = await getProgressReviewsDue(
    parseProgressReviewFilters(params),
  );

  const csv = toCsv(
    [
      "Learner",
      "Tutor Name",
      "ULN",
      "Scheduled Progress Review Date",
      "Actual Progress Review Date",
      "Tutor Signed Date",
      "Learner Signed Date",
      "Employer Signed Date",
    ],
    reviews.map((review) => [
      review.learnerName,
      review.tutorName,
      review.uln ?? "",
      formatDate(review.scheduledReviewDate),
      formatDate(review.actualReviewDate),
      formatDate(review.tutorSignedDate),
      formatDate(review.learnerSignedDate),
      formatDate(review.employerSignedDate),
    ]),
  );

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="progress-reviews-due.csv"',
    },
  });
}
