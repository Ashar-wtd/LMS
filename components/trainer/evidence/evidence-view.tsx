import { EvidenceManager } from "@/components/trainer/evidence/evidence-manager";
import { BackLink } from "@/components/ui/back-link";
import {
  getLearnerPath,
  getPortfolioBackLabel,
  SUPPORTED_FILE_TYPES_PAGE,
} from "@/config/learner-portfolio";
import { getLearnerEvidence } from "@/lib/mock/evidence";

interface EvidenceViewProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
}

/** A learner's evidence files and links. Shared by the trainer's and the learner's portal. */
export async function EvidenceView({ learnerId }: EvidenceViewProps) {
  const { folders, items } = await getLearnerEvidence(learnerId);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink
          href={getLearnerPath(learnerId)}
          label={getPortfolioBackLabel(learnerId)}
        />
        <h1 className="text-xl font-bold text-neutral-900">
          Learning Activity Evidence
        </h1>
      </div>

      <EvidenceManager
        initialFolders={folders}
        initialItems={items}
        fileTypesHref={getLearnerPath(learnerId, SUPPORTED_FILE_TYPES_PAGE)}
      />
    </div>
  );
}
