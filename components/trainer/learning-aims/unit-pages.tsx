"use client";

import { UnitSelectionEditor } from "@/components/trainer/learning-aims/unit-selection-editor";
import { UnitsEditor } from "@/components/trainer/learning-aims/units-editor";
import { getLearnerPath, getLearnerUnitPath } from "@/config/learner-portfolio";
import type { AimUnits, AimUnitSelection } from "@/types/learning-aims";

/**
 * These two wrappers build the links for one learner. They exist because a
 * page on the server cannot hand a function to a component in the browser.
 */

interface UnitSelectionProps {
  learnerId: string;
  selections: AimUnitSelection[];
}

export function LearnerUnitSelection({
  learnerId,
  selections,
}: UnitSelectionProps) {
  return (
    <UnitSelectionEditor
      initialSelections={selections}
      getUnitHref={(unitId) => getLearnerUnitPath(learnerId, unitId)}
      cancelHref={getLearnerPath(learnerId, "manage")}
    />
  );
}

interface LearnerUnitsProps {
  learnerId: string;
  aims: AimUnits[];
}

export function LearnerUnits({ learnerId, aims }: LearnerUnitsProps) {
  return (
    <UnitsEditor
      initialAims={aims}
      getUnitHref={(unitId) => getLearnerUnitPath(learnerId, unitId)}
      cancelHref={getLearnerPath(learnerId, "manage")}
    />
  );
}
