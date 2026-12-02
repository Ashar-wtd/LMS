import type { NextRequest } from "next/server";
import { toCsv } from "@/lib/csv";
import { formatDateTimeWithSeconds } from "@/lib/format";
import { getLearnersLastLoggedIn } from "@/lib/mock/reports";

/** Downloads every record in the chosen date range as a CSV file. */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const records = await getLearnersLastLoggedIn({
    dateFrom: searchParams.get("dateFrom") ?? "",
    dateTo: searchParams.get("dateTo") ?? "",
  });

  const csv = toCsv(
    ["Learner", "Last Logged In"],
    records.map((record) => [
      record.learnerName,
      formatDateTimeWithSeconds(record.lastLoggedInAt),
    ]),
  );

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition":
        'attachment; filename="learners-last-logged-in.csv"',
    },
  });
}
