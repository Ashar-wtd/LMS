import type {
  AimOption,
  AimRecord,
  AimUnitSelection,
  SkillsScan,
  UnitGroup,
} from "@/types/learning-aims";

export const SKILLS_SCAN_LABELS: Record<SkillsScan, string> = {
  "not-known": "Not Known",
  never: "Never",
  sometimes: "Sometimes",
  always: "Always",
};

/** A learning aim as it starts out: dates from the design, everything else not set. */
export function createAimRecord({ id, name }: AimOption): AimRecord {
  return {
    id,
    name,
    weighting: 85,
    weightingPercent: 85,
    startDate: "2025-06-01",
    plannedEndDate: "2025-06-19",
    registrationNumber: "",
    registrationDate: "",
    status: "",
    appliedStatusDate: "",
    achievedDate: "",
    certificateAppliedDate: "",
    actualCertificateDate: "",
  };
}

/** "Mandatory Units (Minimum: 3/ Maximum: 3)" */
export function formatGroupTitle(group: UnitGroup, position: number): string {
  return `${position}. ${group.title} (Minimum: ${group.minimum}/ Maximum: ${group.maximum})`;
}

/**
 * Why the unit choices cannot be saved, or `null` when they are fine.
 * The minimum and maximum only apply while units are "required".
 */
export function getUnitSelectionError(
  selection: AimUnitSelection,
): string | null {
  if (selection.unitsRequired === "override") return null;

  for (const group of selection.groups) {
    const count = group.units.filter((unit) => unit.isSelected).length;

    if (count < group.minimum || count > group.maximum) {
      const range =
        group.minimum === group.maximum
          ? String(group.minimum)
          : `between ${group.minimum} and ${group.maximum}`;
      return `Select ${range} of the ${group.title} for ${selection.aimName}. ${count} selected.`;
    }
  }
  return null;
}
