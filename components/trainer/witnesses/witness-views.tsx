import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus } from "lucide-react";
import { ReportTable } from "@/components/trainer/reports/report-table";
import { WitnessForm } from "@/components/trainer/witnesses/witness-form";
import { smallButtonClass } from "@/components/ui/button-styles";
import { PageHeading } from "@/components/ui/page-heading";
import { Panel } from "@/components/ui/panel";
import {
  getLearnerPath,
  getPortfolioBackLabel,
  getWitnessPath,
} from "@/config/learner-portfolio";
import { NO_ACTION_LABEL, WITNESS_TYPE_LABELS } from "@/config/witnesses";
import {
  getNewWitnessSignatories,
  getWitness,
  getWitnesses,
} from "@/lib/mock/witnesses";
import { EMPTY_WITNESS } from "@/lib/witnesses";

/**
 * The three witness pages: the list, the form for a new witness, and a saved
 * witness. Each is shared by the trainer's and the learner's portal.
 */

const HEADERS = [
  "Expert/Witness Name",
  "Company",
  "Relationship to Learner",
  "Type",
  "Action Required By",
];

interface LearnerProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
}

/** A learner's expert witnesses and witnesses. */
export async function WitnessesView({ learnerId }: LearnerProps) {
  const witnesses = await getWitnesses(learnerId);

  return (
    <div className="space-y-4">
      <PageHeading
        title="Expert/ Witnesses"
        backHref={getLearnerPath(learnerId, "manage")}
        backLabel={getPortfolioBackLabel(learnerId)}
      />

      <Panel
        title="Witnesses"
        hideTitle
        afterTitle={
          <Link
            href={getWitnessPath(learnerId, "new")}
            className={smallButtonClass}
          >
            Create New Witness
            <Plus className="size-3.5" aria-hidden="true" />
          </Link>
        }
      >
        <ReportTable
          headers={HEADERS}
          rows={witnesses.map((witness) => {
            const type = WITNESS_TYPE_LABELS[witness.type];
            const action = witness.actionRequiredBy ?? NO_ACTION_LABEL;

            return {
              key: witness.id,
              cells: [
                {
                  text: witness.name,
                  content: (
                    <Link
                      href={getWitnessPath(learnerId, witness.id)}
                      className="text-blue-600 hover:underline"
                    >
                      {witness.name}
                    </Link>
                  ),
                },
                { text: witness.company, content: witness.company },
                {
                  text: witness.relationshipToLearner,
                  content: witness.relationshipToLearner,
                },
                { text: type, content: type },
                { text: action, content: action },
              ],
            };
          })}
        />
      </Panel>
    </div>
  );
}

/** The form that creates a witness. */
export async function NewWitnessView({ learnerId }: LearnerProps) {
  const listHref = getWitnessPath(learnerId);
  const signatories = await getNewWitnessSignatories(learnerId);

  return (
    <div className="space-y-4">
      <PageHeading
        title="Create Expert/ Witnesses"
        backHref={listHref}
        backLabel="Back to witnesses"
      />
      <WitnessForm
        initialDetails={EMPTY_WITNESS}
        signatories={signatories}
        listHref={listHref}
      />
    </div>
  );
}

interface SavedWitnessViewProps extends LearnerProps {
  witnessId: string;
}

/** A saved witness, shown read-only. */
export async function SavedWitnessView({
  learnerId,
  witnessId,
}: SavedWitnessViewProps) {
  const listHref = getWitnessPath(learnerId);
  const witness = await getWitness(learnerId, witnessId);
  if (!witness) notFound();

  return (
    <div className="space-y-4">
      <PageHeading
        title="Expert/ Witness"
        backHref={listHref}
        backLabel="Back to witnesses"
      />
      <WitnessForm
        initialDetails={witness.details}
        signatories={witness.signatories}
        savedDocuments={witness.documents}
        readOnly
        listHref={listHref}
      />
    </div>
  );
}
