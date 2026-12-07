import { CircleCheck } from "lucide-react";
import { PillButton } from "@/components/ui/pill-button";
import { formatShortDateTime } from "@/lib/format";
import { formatDuration, getEntryEnd } from "@/lib/timesheets";
import type { CategoryTotal, TimesheetEntry } from "@/types/timesheets";

const headerClass =
  "px-3 py-2.5 font-normal [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200";

interface CategoryTotalsTableProps {
  totals: CategoryTotal[];
}

/** "Timesheets": time per category, off-the-job and in total. */
export function CategoryTotalsTable({ totals }: CategoryTotalsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[24rem] border-collapse text-left text-xs text-neutral-900">
        <thead>
          <tr className="border-b border-neutral-200 text-neutral-500">
            <th scope="col" className={headerClass}>
              Category
            </th>
            <th scope="col" className={`${headerClass} w-28`}>
              Off-the-job
            </th>
            <th scope="col" className={`${headerClass} w-28`}>
              Total
            </th>
          </tr>
        </thead>
        <tbody>
          {totals.length === 0 && (
            <tr>
              <td colSpan={3} className="py-8 text-center text-neutral-500">
                No time was recorded between these dates.
              </td>
            </tr>
          )}
          {totals.map((total) => (
            <tr
              key={total.category}
              className="border-b border-neutral-200 last:border-b-0"
            >
              <th scope="row" className="px-3 py-3 font-normal">
                {total.category}
              </th>
              <td className="px-3 py-3">
                {formatDuration(total.offTheJobMinutes)}
              </td>
              <td className="px-3 py-3">
                {formatDuration(total.totalMinutes)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const ENTRY_HEADERS = [
  "Spent by",
  "Recorded by",
  "Category",
  "Date from",
  "Date to",
  "Description",
  "Time (minutes)",
  "Off-the-job",
  "Action",
];

interface EntryTableProps {
  entries: TimesheetEntry[];
  onEdit: (entry: TimesheetEntry) => void;
  onDelete: (entry: TimesheetEntry) => void;
}

/** "Entries": one row per piece of recorded time, with Edit and Delete. */
export function EntryTable({ entries, onEdit, onDelete }: EntryTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[54rem] border-collapse text-center text-xs text-neutral-900">
        <thead>
          <tr className="border-b border-neutral-200 text-neutral-500">
            {ENTRY_HEADERS.map((header) => (
              <th key={header} scope="col" className={headerClass}>
                <span className="mx-auto block max-w-20">{header}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {entries.length === 0 && (
            <tr>
              <td
                colSpan={ENTRY_HEADERS.length}
                className="py-8 text-neutral-500"
              >
                No entries match these dates.
              </td>
            </tr>
          )}
          {entries.map((entry) => (
            <tr
              key={entry.id}
              className="border-b border-neutral-200 last:border-b-0"
            >
              <td className="px-3 py-3">{entry.spentBy}</td>
              <td className="px-3 py-3">{entry.recordedBy}</td>
              <td className="max-w-28 px-3 py-3">{entry.category}</td>
              <td className="px-3 py-3">
                <DateAndTime iso={entry.startsAt} />
              </td>
              <td className="px-3 py-3">
                <DateAndTime iso={getEntryEnd(entry)} />
              </td>
              <td className="max-w-52 px-3 py-3">{entry.description}</td>
              <td className="px-3 py-3">{entry.durationMinutes}</td>
              <td className="px-3 py-3">
                {entry.isOffTheJob ? (
                  <CircleCheck
                    className="mx-auto size-4"
                    role="img"
                    aria-label="Yes"
                  />
                ) : (
                  <span className="sr-only">No</span>
                )}
              </td>
              <td className="px-3 py-3">
                <span className="inline-flex gap-1.5">
                  <PillButton
                    onClick={() => onEdit(entry)}
                    aria-label={`Edit entry: ${entry.description}`}
                  >
                    Edit
                  </PillButton>
                  <PillButton
                    onClick={() => onDelete(entry)}
                    aria-label={`Delete entry: ${entry.description}`}
                  >
                    Delete
                  </PillButton>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** "07/02/25" with the time on the line below, as the design stacks them. */
function DateAndTime({ iso }: { iso: string }) {
  const [date, time] = formatShortDateTime(iso).split(" ");

  return (
    <>
      {date}
      <br />
      {time}
    </>
  );
}
