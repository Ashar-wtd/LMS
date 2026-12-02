import Link from "next/link";
import { formatDateTimeWithSeconds } from "@/lib/format";
import type { LearnerLoginRecord } from "@/types/reports";

interface LearnerLoginTableProps {
  records: LearnerLoginRecord[];
}

export function LearnerLoginTable({ records }: LearnerLoginTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 px-3 py-1">
      <table className="w-full border-collapse text-xs text-neutral-900">
        <thead>
          <tr className="border-b border-neutral-200 text-neutral-500">
            <th scope="col" className="w-1/2 px-3 py-2.5 text-left font-normal">
              Learner
            </th>
            <th
              scope="col"
              className="border-l border-neutral-200 px-3 py-2.5 font-normal"
            >
              Last Logged In
            </th>
          </tr>
        </thead>
        <tbody>
          {records.length === 0 && (
            <tr>
              <td colSpan={2} className="py-8 text-center text-neutral-500">
                No records match these dates.
              </td>
            </tr>
          )}
          {records.map((record) => (
            <tr
              key={record.learnerId}
              className="border-b border-neutral-200 last:border-b-0"
            >
              <td className="px-3 py-3">
                <Link
                  href={`/trainer/learners/${record.learnerId}`}
                  className="text-blue-600 hover:underline"
                >
                  {record.learnerName}
                </Link>
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-center">
                {formatDateTimeWithSeconds(record.lastLoggedInAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
