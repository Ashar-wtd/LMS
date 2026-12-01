import Link from "next/link";
import { formatShortDateTime } from "@/lib/format";
import type { FormInstance } from "@/types/learner-forms";

const COLUMNS = [
  "Form Name",
  "Learner Name",
  "Instance Name",
  "Date Created",
  "Date Modified",
  "Signatures",
  "Action",
];

interface InstanceTableProps {
  instances: FormInstance[];
  /** Folder the "Open" links point into, e.g. "/trainer/forms/learner-forms". */
  basePath: string;
}

export function InstanceTable({ instances, basePath }: InstanceTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px] border-collapse text-center text-xs text-neutral-900">
        <thead>
          <tr className="border-y border-neutral-200">
            {COLUMNS.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-3 py-2 font-normal text-neutral-500 first:text-left [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {instances.length === 0 && (
            <tr>
              <td colSpan={COLUMNS.length} className="py-10 text-neutral-500">
                No form instances match these filters.
              </td>
            </tr>
          )}
          {instances.map((instance) => (
            <tr key={instance.id} className="border-b border-neutral-200">
              <td className="max-w-44 px-3 py-3 text-left">
                {instance.formName}
              </td>
              <td className="whitespace-nowrap px-3 py-3">
                {instance.learnerName}
              </td>
              <td className="max-w-56 px-3 py-3">{instance.instanceName}</td>
              <td className="whitespace-nowrap px-3 py-3">
                {formatShortDateTime(instance.createdAt)}
              </td>
              <td className="whitespace-nowrap px-3 py-3">
                {formatShortDateTime(instance.modifiedAt)}
              </td>
              <td className="px-3 py-3">
                {/* Read-only: it shows whether the form has been signed. */}
                <input
                  type="checkbox"
                  checked={instance.isSigned}
                  disabled
                  readOnly
                  aria-label={instance.isSigned ? "Signed" : "Not signed"}
                  className="size-4 accent-neutral-900"
                />
              </td>
              <td className="px-3 py-3">
                <Link
                  href={`${basePath}/${instance.id}`}
                  aria-label={`Open ${instance.instanceName}`}
                  className="inline-block rounded-full bg-neutral-900 px-3 py-0.5 text-[11px] font-medium text-white hover:bg-neutral-700"
                >
                  Open
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
