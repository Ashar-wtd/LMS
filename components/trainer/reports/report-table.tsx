import type { ReportRow } from "@/lib/reports/types";

/** Roughly how wide a column needs to be before the table should scroll sideways. */
const MIN_COLUMN_WIDTH = 96;

interface ReportTableProps {
  headers: string[];
  rows: ReportRow[];
}

/** Table used by every report. The first column is left-aligned, the rest centred. */
export function ReportTable({ headers, rows }: ReportTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 px-3 py-1">
      <table
        className="w-full border-collapse text-center text-xs text-neutral-900"
        style={{ minWidth: headers.length * MIN_COLUMN_WIDTH }}
      >
        <thead>
          <tr className="border-b border-neutral-200 text-neutral-500">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-3 py-2.5 font-normal first:text-left [&:first-child>span]:mx-0 [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200"
              >
                <span className="mx-auto block max-w-28">{header}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={headers.length} className="py-8 text-neutral-500">
                No records match these criteria.
              </td>
            </tr>
          )}
          {rows.map((row) => (
            <tr
              key={row.key}
              className="border-b border-neutral-200 last:border-b-0"
            >
              {row.cells.map((cell, index) => (
                <td
                  key={headers[index]}
                  className="max-w-40 px-3 py-3 first:text-left"
                >
                  {cell.content}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
