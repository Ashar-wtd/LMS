import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Plus } from "lucide-react";
import { ReportTable } from "@/components/trainer/reports/report-table";
import { BackLink } from "@/components/ui/back-link";
import { smallButtonClass } from "@/components/ui/button-styles";
import { Panel } from "@/components/ui/panel";
import { getLearnerPath, getWitnessPath } from "@/config/learner-portfolio";
import { NO_ACTION_LABEL, WITNESS_TYPE_LABELS } from "@/config/witnesses";
import { getWitnesses } from "@/lib/mock/witnesses";

export const metadata: Metadata = {
  title: "Expert/ Witnesses",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function WitnessesPage({ params }: PageProps) {
  return (
    // The learner comes from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading witnesses…</p>}
    >
      <Witnesses params={params} />
    </Suspense>
  );
}

const HEADERS = [
  "Expert/Witness Name",
  "Company",
  "Relationship to Learner",
  "Type",
  "Action Required By",
];

async function Witnesses({ params }: PageProps) {
  const { learnerId } = await params;
  const witnesses = await getWitnesses(learnerId);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink
          href={getLearnerPath(learnerId, "manage")}
          label="Back to learner portfolio"
        />
        <h1 className="text-xl font-bold text-neutral-900">
          Expert/ Witnesses
        </h1>
      </div>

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
