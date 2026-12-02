import type { NextRequest } from "next/server";
import { toCsv } from "@/lib/csv";
import { readCriteria } from "@/lib/reports/read-criteria";
import { getReport } from "@/lib/reports/registry";

interface RouteContext {
  params: Promise<{ report: string }>;
}

/** Downloads every record that matches the chosen criteria as a CSV file. */
export async function GET(request: NextRequest, { params }: RouteContext) {
  const { report: slug } = await params;
  const report = getReport(slug);
  if (!report) return new Response("Report not found", { status: 404 });

  const criteria = readCriteria(
    report,
    Object.fromEntries(request.nextUrl.searchParams),
  );
  const rows = await report.getRows(criteria);
  const csv = toCsv(
    report.headers,
    rows.map((row) => row.cells.map((cell) => cell.text)),
  );

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${report.slug}.csv"`,
    },
  });
}
