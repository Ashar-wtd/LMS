import { notFound } from "next/navigation";
import { ProgressUnitDetails } from "@/components/trainer/progress/progress-unit-details";
import { BackLink } from "@/components/ui/back-link";
import { getProgressDetailPath } from "@/config/learner-portfolio";
import { getProgressUnit } from "@/lib/mock/progress";

interface ProgressUnitViewProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
  unitId: string;
}

/** "Progress Unit Details" for one unit. Shared by the trainer's and the learner's portal. */
export async function ProgressUnitView({
  learnerId,
  unitId,
}: ProgressUnitViewProps) {
  const unit = await getProgressUnit(learnerId, unitId);
  if (!unit) notFound();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink
          href={getProgressDetailPath(learnerId)}
          label="Back to progress"
        />
        <h1 className="text-xl font-bold text-neutral-900">
          Progress Unit Details
        </h1>
      </div>

      {/* The key gives each unit its own comments box and open tab. */}
      <ProgressUnitDetails key={unit.id} learnerId={learnerId} unit={unit} />
    </div>
  );
}
