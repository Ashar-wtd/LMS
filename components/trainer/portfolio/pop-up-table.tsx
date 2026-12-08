import type { ReactNode } from "react";

interface PopUpTableProps {
  headers: string[];
  /** One entry per row: its key, and a cell for each header. */
  rows: { key: string; cells: ReactNode[] }[];
  /** Shown instead of rows when there are none. */
  emptyText: string;
}

/** Read-only table inside a portfolio pop-up. The first column is left-aligned, the rest centred. */
export function PopUpTable({ headers, rows, emptyText }: PopUpTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[34rem] border-collapse text-center text-xs text-neutral-900">
        <thead>
          <tr className="border-b border-neutral-200 text-neutral-500">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-3 py-2.5 font-normal first:text-left [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={headers.length} className="py-6 text-neutral-500">
                {emptyText}
              </td>
            </tr>
          )}
          {rows.map((row) => (
            <tr key={row.key} className="border-b border-neutral-200">
              {row.cells.map((cell, index) => (
                <td key={headers[index]} className="px-3 py-3 first:text-left">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
