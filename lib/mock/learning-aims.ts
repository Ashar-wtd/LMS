import { createAimRecord } from "@/lib/learning-aims";
import type {
  AimOption,
  AimUnits,
  AimUnitSelection,
  LearnerAims,
  SelectableUnit,
  UnitSchedule,
} from "@/types/learning-aims";
import type { UnitDetail } from "@/types/templates";

/**
 * Sample data copied from the design.
 * TODO: replace each function with a call to the API.
 */

const option = (id: string, name: string, suffix = ""): AimOption => ({
  id,
  name,
  label: `[${id}] ${name}${suffix && ` [${suffix}]`}`,
});

const AIM_OPTIONS: AimOption[] = [
  option(
    "64172",
    "Customer Service Practitioner Apprenticeship Standard",
    "122AS",
  ),
  option(
    "60090",
    "Customer Service Practitioner Gateway to End Point Assessment",
    "122GW",
  ),
  option(
    "74188",
    "Customer Service Specialist Apprenticeship Standard (February 2024)",
    "278AS",
  ),
  option(
    "74189",
    "Customer Service Specialist Gateway to End Point Assessment (February 2024)",
    "278GW",
  ),
  option(
    "56404",
    "NCFE Level 1 Functional Skills Qualification in English (September 2019)",
  ),
  option(
    "56405",
    "NCFE Level 1 Functional Skills Qualification in Mathematics (September 2019)",
  ),
  option("67215", "Business Administrator Apprenticeship Standard", "196AS"),
  option("48562", "Business Administrator Gateway to End Point", "196GW"),
  option(
    "56403",
    "NCFE Level 2 Functional Skills Qualification in English (September 2019)",
  ),
  option(
    "56402",
    "NCFE Level 2 Functional Skills Qualification in Mathematics (September 2019)",
  ),
];

/** Ids of the aims the sample learner is already on. */
const LEARNER_AIM_IDS = ["67215", "48562", "56403", "56402"];

function getLearnerAimOptions(): AimOption[] {
  return AIM_OPTIONS.filter(({ id }) => LEARNER_AIM_IDS.includes(id));
}

/** The learner's aims and the choices on the Learning Aims page. Every learner id returns the same sample. */
export async function getLearnerAims(learnerId: string): Promise<LearnerAims> {
  return {
    templateId: "st00700",
    templates: [
      { id: "st00700", name: "ST00700 Business Admin" },
      { id: "st0072", name: "ST0072 Customer Service Practitioner" },
    ],
    aims: learnerId ? getLearnerAimOptions().map(createAimRecord) : [],
    aimOptions: AIM_OPTIONS,
    statuses: ["Continuing", "Achieved", "Withdrawn", "Break in learning"],
    endDateReasons: [
      "Break in learning",
      "Extension agreed",
      "Change of programme",
    ],
    newEndDateDefault: "2024-12-27",
  };
}

const unit = (id: string, title: string): SelectableUnit => ({
  id,
  code: "Unit 1",
  title,
  isSelected: false,
  skillsScan: "not-known",
  comment: "",
});

/** The units that can be chosen for each of the learner's aims. */
export async function getUnitSelections(
  learnerId: string,
): Promise<AimUnitSelection[]> {
  return getLearnerAimOptions().map((aim) => ({
    aimId: aim.id,
    aimName: aim.name,
    unitsRequired: learnerId ? "override" : "required",
    groups: [
      {
        id: "mandatory",
        title: "Mandatory Units",
        minimum: 3,
        maximum: 3,
        units: [
          unit(`${aim.id}-skill`, "Skill"),
          unit(`${aim.id}-knowledge`, "Knowledge"),
          unit(`${aim.id}-behaviour`, "Behaviour"),
        ],
      },
    ],
  }));
}

const schedule = (id: string): UnitSchedule => ({
  id,
  name: "Unit 01",
  weighting: null,
  plannedStartDate: "2025-06-19",
  actualStartDate: "2025-06-19",
  plannedEndDate: "2025-06-19",
});

/** The chosen units of each aim, with their dates. */
export async function getAimUnits(learnerId: string): Promise<AimUnits[]> {
  const [standard, gateway] = getLearnerAimOptions();

  return learnerId
    ? [
        {
          aimId: standard.id,
          aimName: standard.name,
          units: ["skills", "knowledge", "behaviours"].map(schedule),
        },
        { aimId: gateway.id, aimName: gateway.name, units: [schedule("epa")] },
      ]
    : [];
}

const pass = (code: string) => ({
  code,
  text: "The learner has achieved a pass",
});
const distinction = (code: string) => ({
  code,
  text: "The learner has achieved a distinction",
});

/**
 * A unit's outcomes and criteria. Every unit id returns the same sample.
 * TODO: return `null` when there is no unit with that id.
 */
export async function getLearnerUnit(
  unitId: string,
): Promise<UnitDetail | null> {
  const outcome = (number: number, title: string) => ({
    id: `outcome-${number}`,
    code: String(number),
    ref: `Ref ${number}`,
    title,
    criteria: [pass(`${number}.1`), distinction(`${number}.2`)],
  });

  return {
    id: unitId,
    code: "Unit 01",
    title: "End Point Assessment",
    framework: "~ Business Administrator End Point Assessment",
    outcomes: [
      outcome(1, "Knowledge Test"),
      outcome(2, "Portfolio Based Interview"),
      outcome(3, "Project/Improvement Presentation"),
      outcome(4, "Overall Grade"),
    ],
  };
}
