"use client";

import { Fragment, useState } from "react";
import {
  CalendarCheck,
  CalendarDays,
  ChevronDown,
  CircleUserRound,
  Contact,
  IdCard,
  Target,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { formatShortDate } from "@/lib/format";
import type { LearningAim } from "@/types/learner-portfolio";

interface LearningAimsTableProps {
  aims: LearningAim[];
  /** Start with every aim closed, instead of the first one open. */
  startCollapsed?: boolean;
}

/** Learning aims with their progress. Each row expands to show the aim's details. */
export function LearningAimsTable({
  aims,
  startCollapsed = false,
}: LearningAimsTableProps) {
  // For a trainer the first aim starts open, as in the design.
  const [openIds, setOpenIds] = useState<string[]>(
    aims[0] && !startCollapsed ? [aims[0].id] : [],
  );

  function toggle(id: string) {
    setOpenIds((ids) =>
      ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id],
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 px-3 py-1">
      <table className="w-full min-w-[520px] border-collapse text-xs text-neutral-900">
        <thead>
          <tr className="border-b border-neutral-200 text-neutral-500">
            <th scope="col" className="px-3 py-2.5 text-left font-normal">
              Learning Aim
            </th>
            {["Current Progress", "Target Progress", "Action"].map((header) => (
              <th
                key={header}
                scope="col"
                className="border-l border-neutral-200 px-3 py-2.5 font-normal"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {aims.map((aim) => {
            const isOpen = openIds.includes(aim.id);
            const detailsId = `aim-details-${aim.id}`;

            return (
              <Fragment key={aim.id}>
                <tr className={cn(!isOpen && "border-b border-neutral-200")}>
                  <th scope="row" className="px-3 py-3 text-left font-normal">
                    {aim.name}
                  </th>
                  <td className="px-3 py-3 text-center">
                    {aim.currentProgressPercent}%
                  </td>
                  <td className="px-3 py-3 text-center">
                    {aim.targetProgressPercent}%
                  </td>
                  <td className="px-3 py-3 text-center">
                    <button
                      type="button"
                      onClick={() => toggle(aim.id)}
                      aria-expanded={isOpen}
                      aria-controls={detailsId}
                      aria-label={`${isOpen ? "Hide" : "Show"} details for ${aim.name}`}
                      className="rounded-md p-1 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "size-4 transition-transform",
                          isOpen && "rotate-180",
                        )}
                      />
                    </button>
                  </td>
                </tr>
                {isOpen && (
                  <tr id={detailsId} className="border-b border-neutral-200">
                    <td colSpan={4} className="px-0 pb-4 pt-1">
                      <AimDetails aim={aim} />
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function AimDetails({ aim }: { aim: LearningAim }) {
  const details: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: Contact, label: "Trainer:", value: aim.trainerName },
    {
      icon: Target,
      label: "Learning Aim Status:",
      value: aim.status ?? "Not set",
    },
    {
      icon: IdCard,
      label: "Award Registration Number:",
      value: aim.awardRegistrationNumber ?? "Pending",
    },
    {
      icon: CalendarCheck,
      label: "Start Date:",
      value: formatShortDate(aim.startDate),
    },
    {
      icon: CalendarDays,
      label: "Planned End Date:",
      value: formatShortDate(aim.plannedEndDate),
    },
    { icon: CircleUserRound, label: "IQA:", value: aim.iqaName ?? "Not set" },
  ];

  return (
    <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {details.map(({ icon: Icon, label, value }) => (
        <div
          key={label}
          className="flex items-center gap-3 rounded-lg bg-neutral-50 px-4 py-3"
        >
          <Icon className="size-5 shrink-0" aria-hidden="true" />
          <div>
            <dt className="font-semibold text-neutral-900">{label}</dt>
            <dd className="mt-0.5 text-neutral-600">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
