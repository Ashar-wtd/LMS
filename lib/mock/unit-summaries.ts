import type { UnitSummaryGroup } from "@/types/unit-summaries";

/** Builds the rows of one aim. All of them belong to the aim's first unit. */
function toGroup(
  aimId: string,
  aimName: string,
  names: string[],
): UnitSummaryGroup {
  return {
    aimId,
    aimName,
    units: names.map((name, index) => ({
      id: `${aimId}-${index}`,
      name,
      unitId: `${aimId}-1`,
      progressPercent: 0,
      actionRequiredBy: "Learner/Trainer",
    })),
  };
}

/**
 * A learner's unit summaries, by learning aim. Sample copied from the design.
 * TODO: replace with a call to the unit summary API for `learnerId`.
 */
export async function getUnitSummaries(
  learnerId: string,
): Promise<UnitSummaryGroup[]> {
  // The sample is the same for every learner, so `learnerId` is not used yet.
  void learnerId;

  return [
    toGroup("gateway", "Business Administrator Gateway to End Point", [
      "Unit 01 - Gateway to End Point Assessment",
      "1 - Mock Knowledge Test",
      "2 - Portfolio Based Mock Interview",
    ]),
    toGroup("epa", "~ Business Administrator End Point Assessment", [
      "Unit 01 - End Point Assessment",
      "1 - Knowledge Test",
      "2 - Project/Improvement Presentation",
    ]),
  ];
}
