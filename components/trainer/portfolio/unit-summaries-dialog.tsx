"use client";

import { useState } from "react";
import Link from "next/link";
import {
  REASSIGN_TO,
  ReassignDialog,
} from "@/components/trainer/portfolio/reassign-dialog";
import { smallButtonClass } from "@/components/ui/button-styles";
import { Modal } from "@/components/ui/modal";
import {
  getProgressDetailPath,
  isOwnPortfolio,
} from "@/config/learner-portfolio";
import { usePortfolioPanel } from "@/hooks/use-portfolio-panel";
import type { UnitSummaryGroup } from "@/types/unit-summaries";

const cellClass = "px-3 py-2.5";
const headerClass = `${cellClass} border-l border-neutral-200 font-normal text-neutral-500`;

interface UnitSummariesDialogProps {
  learnerId: string;
  groups: UnitSummaryGroup[];
}

/**
 * "Unit Summaries" pop-up on the portfolio: every unit by learning aim, with
 * its progress and who has to act on it next.
 */
export function UnitSummariesDialog({
  learnerId,
  groups: initialGroups,
}: UnitSummariesDialogProps) {
  const panel = usePortfolioPanel("unitSummaries");
  // Only a trainer can reassign an action. The learner just sees who it is with.
  const canReassign = !isOwnPortfolio(learnerId);
  const [groups, setGroups] = useState(initialGroups);
  // Id of the unit summary being reassigned. Its pop-up takes the place of the list.
  const [reassigningId, setReassigningId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const units = groups.flatMap((group) => group.units);
  const reassigning = units.find(({ id }) => id === reassigningId);

  function handleClose() {
    setNotice("");
    panel.close();
  }

  function handleReassign(unitId: string, unitName: string) {
    // TODO: send the reassignment, with its reason, to the unit summary API.
    setGroups((current) =>
      current.map((group) => ({
        ...group,
        units: group.units.map((unit) =>
          unit.id === unitId
            ? { ...unit, actionRequiredBy: REASSIGN_TO }
            : unit,
        ),
      })),
    );
    setReassigningId(null);
    setNotice(
      `"${unitName}" now shows as reassigned to the ${REASSIGN_TO.toLowerCase()}, on this page only. Reassigning is not connected to a server yet.`,
    );
  }

  if (!panel.isOpen) return null;

  if (reassigning) {
    return (
      <ReassignDialog
        pendingFrom={reassigning.actionRequiredBy}
        onReassign={() => handleReassign(reassigning.id, reassigning.name)}
        // Closing the question goes back to the list of units.
        onClose={() => setReassigningId(null)}
      />
    );
  }

  return (
    <Modal
      open
      size="lg"
      title={`Unit Summaries (${units.length})`}
      onClose={handleClose}
    >
      <div className="space-y-5 overflow-x-auto">
        {groups.length === 0 && (
          <p className="text-xs text-neutral-500">
            This learner has no unit summaries yet.
          </p>
        )}
        {groups.map((group) => (
          <table
            key={group.aimId}
            className="w-full min-w-[34rem] border-collapse text-center text-xs text-neutral-900"
          >
            <thead>
              <tr className="border-b border-neutral-200">
                <th
                  scope="col"
                  className={`${cellClass} text-left font-semibold`}
                >
                  {group.aimName}
                </th>
                <th scope="col" className={`${headerClass} w-24`}>
                  Progress
                </th>
                <th scope="col" className={`${headerClass} w-36`}>
                  Action Required By
                </th>
                <th scope="col" className={`${headerClass} w-28`}>
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {group.units.map((unit) => (
                <tr key={unit.id} className="border-b border-neutral-200">
                  <th
                    scope="row"
                    className={`${cellClass} text-left font-normal`}
                  >
                    {unit.name}
                  </th>
                  <td className={cellClass}>{unit.progressPercent}%</td>
                  <td className={cellClass}>
                    {canReassign ? (
                      <button
                        type="button"
                        onClick={() => setReassigningId(unit.id)}
                        aria-label={`${unit.actionRequiredBy}: reassign the action on ${unit.name}`}
                        className="text-blue-600 hover:underline"
                      >
                        {unit.actionRequiredBy}
                      </button>
                    ) : (
                      unit.actionRequiredBy
                    )}
                  </td>
                  <td className={cellClass}>
                    <Link
                      href={getProgressDetailPath(learnerId, unit.unitId)}
                      aria-label={`View ${unit.name}`}
                      className={`${smallButtonClass} h-6 w-full justify-center`}
                    >
                      {canReassign ? "View" : "View Details"}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
      <p role="status" className="mt-3 text-xs text-neutral-600 empty:hidden">
        {notice}
      </p>
    </Modal>
  );
}
