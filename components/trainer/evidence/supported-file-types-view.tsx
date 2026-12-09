import { SquareCheck } from "lucide-react";
import { BackLink } from "@/components/ui/back-link";
import {
  EVIDENCE_FILES_PAGE,
  getLearnerPath,
} from "@/config/learner-portfolio";
import { SUPPORTED_FILE_TYPES } from "@/config/supported-file-types";

const HEADERS = ["File Extension", "Description", "Category"];
const cellClass = "border border-neutral-300 px-3 py-1.5";

interface SupportedFileTypesViewProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
}

/**
 * The list of file types that can be uploaded as evidence. Shared by the
 * trainer's and the learner's portal. The back arrow returns to the evidence
 * page, which is where the list is opened from.
 */
export function SupportedFileTypesView({
  learnerId,
}: SupportedFileTypesViewProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink
          href={getLearnerPath(learnerId, EVIDENCE_FILES_PAGE)}
          label="Back to Learning Activity Evidence"
        />
        <h1 className="text-xl font-bold text-neutral-900">
          Supported file format
        </h1>
      </div>

      <p className="flex items-start gap-2 rounded-md border border-neutral-300 px-3 py-2 text-xs text-neutral-900">
        <SquareCheck
          className="mt-px size-3.5 shrink-0 text-green-600"
          aria-hidden="true"
        />
        This is a list of file types that you are able to upload into Prime. If
        the file you are trying to upload is not listed then please contact us
      </p>

      <div className="overflow-x-auto rounded-md border border-neutral-300 p-2">
        <table className="w-full min-w-[36rem] border-collapse text-left text-xs text-neutral-900">
          <thead>
            <tr className="bg-slate-600 text-white">
              {HEADERS.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="border border-slate-600 px-3 py-2 text-center font-semibold"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SUPPORTED_FILE_TYPES.map(
              ({ extension, description, category }) => (
                <tr key={extension}>
                  <th scope="row" className={`${cellClass} w-1/6 font-normal`}>
                    {extension}
                  </th>
                  <td className={cellClass}>{description}</td>
                  <td className={`${cellClass} w-1/4`}>{category}</td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
