"use client";

import Link from "next/link";
import { PopUpTable } from "@/components/trainer/portfolio/pop-up-table";
import { Modal } from "@/components/ui/modal";
import { getWitnessPath } from "@/config/learner-portfolio";
import { NO_ACTION_LABEL, WITNESS_TYPE_LABELS } from "@/config/witnesses";
import { usePortfolioPanel } from "@/hooks/use-portfolio-panel";
import type { WitnessSummary } from "@/types/witnesses";

const HEADERS = [
  "Expert/Witness Name",
  "Company",
  "Relationship to Learner",
  "Type",
  "Action Required By",
];

interface WitnessesDialogProps {
  learnerId: string;
  witnesses: WitnessSummary[];
}

/** "Expert Witnesses & Witnesses" pop-up on the portfolio. A name opens that witness. */
export function WitnessesDialog({
  learnerId,
  witnesses,
}: WitnessesDialogProps) {
  const panel = usePortfolioPanel("witnesses");
  if (!panel.isOpen) return null;

  return (
    <Modal
      open
      size="lg"
      title={`Expert Witnesses & Witnesses (${witnesses.length})`}
      onClose={panel.close}
    >
      <PopUpTable
        headers={HEADERS}
        emptyText="This learner has no witnesses yet."
        rows={witnesses.map((witness) => ({
          key: witness.id,
          cells: [
            <Link
              key="name"
              href={getWitnessPath(learnerId, witness.id)}
              className="text-blue-600 hover:underline"
            >
              {witness.name}
            </Link>,
            witness.company,
            witness.relationshipToLearner,
            WITNESS_TYPE_LABELS[witness.type],
            witness.actionRequiredBy ?? NO_ACTION_LABEL,
          ],
        }))}
      />
    </Modal>
  );
}
