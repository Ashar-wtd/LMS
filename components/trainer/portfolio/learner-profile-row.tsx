"use client";

import { useState, type ReactNode } from "react";
import { ChevronRight, CircleArrowRight } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import type { LearnerProfile } from "@/types/learner-portfolio";

interface LearnerProfileRowProps {
  learnerName: string;
  profile: LearnerProfile;
  /** Classes of a row of the "Information & Options" list, so this one matches. */
  className: string;
}

/**
 * The "Profile" row of "Information & Options". Unlike the other rows it
 * opens a pop-up with the learner's contact details instead of a page.
 */
export function LearnerProfileRow({
  learnerName,
  profile,
  className,
}: LearnerProfileRowProps) {
  const [isOpen, setIsOpen] = useState(false);
  const title = `${learnerName}'s Profile`;

  const details: { label: string; value: ReactNode }[] = [
    { label: "Place of Study/Work:", value: profile.placeOfStudyOrWork },
    { label: "Study/Work Address:", value: profile.studyOrWorkAddress },
    { label: "Contact Telephone:", value: profile.contactTelephone },
    { label: "Contact Email:", value: profile.contactEmail },
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        className={`${className} w-full text-left`}
      >
        <CircleArrowRight className="size-4 shrink-0" aria-hidden="true" />
        <span className="flex-1">{title}</span>
        <ChevronRight
          className="size-3.5 shrink-0 text-neutral-400"
          aria-hidden="true"
        />
      </button>

      <Modal
        open={isOpen}
        size="lg"
        title={title}
        onClose={() => setIsOpen(false)}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-center text-xs text-neutral-900">
            <thead>
              <tr className="border-b border-neutral-200 text-neutral-500">
                {[
                  ...details.map(({ label }) => label),
                  "CV & Other Documents:",
                ].map((label) => (
                  <th
                    key={label}
                    scope="col"
                    className="px-3 py-2.5 font-normal [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200"
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-neutral-200">
                {details.map(({ label, value }) => (
                  <td key={label} className="break-words px-3 py-3">
                    {value ?? "Not provided"}
                  </td>
                ))}
                <td className="px-3 py-3">
                  {profile.documents.length === 0 ? (
                    "Nothing attached"
                  ) : (
                    <ul className="space-y-1">
                      {profile.documents.map((document) => (
                        <li key={document.url}>
                          <a
                            href={document.url}
                            className="text-blue-600 underline hover:text-blue-800"
                          >
                            {document.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Modal>
    </>
  );
}
