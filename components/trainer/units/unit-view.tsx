import { notFound } from "next/navigation";
import { UnitDetailView } from "@/components/trainer/units/unit-detail-view";
import {
  getLearnerPath,
  getLearningAimPath,
  isOwnPortfolio,
} from "@/config/learner-portfolio";
import { getLearnerUnit } from "@/lib/mock/learning-aims";

interface UnitViewProps {
  /** A learner's id, or `OWN_PORTFOLIO_ID` in the learner's own portal. */
  learnerId: string;
  unitId: string;
}

/**
 * The outcomes and criteria of one of a learner's units. Shared by the
 * trainer's and the learner's portal.
 */
export async function UnitView({ learnerId, unitId }: UnitViewProps) {
  const unit = await getLearnerUnit(unitId);
  if (!unit) notFound();

  // The learner has no page listing their units, so they go back to their dashboard.
  const isOwn = isOwnPortfolio(learnerId);

  return (
    <UnitDetailView
      unit={unit}
      backHref={
        isOwn
          ? getLearnerPath(learnerId)
          : getLearningAimPath(learnerId, "units")
      }
      backLabel={isOwn ? "Back to dashboard" : "Back to units"}
    />
  );
}
