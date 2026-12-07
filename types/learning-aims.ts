/** Types for managing a learner's learning aims and units. Dates are "YYYY-MM-DD", or "" when not set. */

/** A learning aim the learner is registered on, with its dates and status. */
export interface AimRecord {
  id: string;
  name: string;
  weighting: number;
  weightingPercent: number;
  startDate: string;
  plannedEndDate: string;
  registrationNumber: string;
  registrationDate: string;
  /** "" is "Not set". */
  status: string;
  appliedStatusDate: string;
  achievedDate: string;
  certificateAppliedDate: string;
  actualCertificateDate: string;
}

/** The values "Quick Fill" can copy onto every learning aim. */
export type AimQuickFill = Pick<
  AimRecord,
  | "startDate"
  | "plannedEndDate"
  | "registrationNumber"
  | "registrationDate"
  | "status"
  | "appliedStatusDate"
  | "certificateAppliedDate"
  | "actualCertificateDate"
>;

/** A learning aim that can be added to the learner, as the picker lists it. */
export interface AimOption {
  id: string;
  /** Full text of the line, e.g. "[67215] Business Administrator Apprenticeship Standard [196AS]". */
  label: string;
  /** Name used once the aim is on the learner's page. */
  name: string;
}

export interface QualificationTemplateOption {
  id: string;
  name: string;
}

/** Everything the Learning Aims page needs. */
export interface LearnerAims {
  templateId: string;
  templates: QualificationTemplateOption[];
  aims: AimRecord[];
  /** Every aim that can be chosen in "Add more learning aims", the learner's own included. */
  aimOptions: AimOption[];
  statuses: string[];
  /** Reasons offered when a planned end date is changed. */
  endDateReasons: string[];
  /** Date the "New Date" box starts on. */
  newEndDateDefault: string;
}

export type SkillsScan = "not-known" | "never" | "sometimes" | "always";

/** A unit that can be chosen for a learning aim. */
export interface SelectableUnit {
  id: string;
  code: string;
  title: string;
  isSelected: boolean;
  skillsScan: SkillsScan;
  comment: string;
}

/** A group of units with how many must be chosen, e.g. "Mandatory Units". */
export interface UnitGroup {
  id: string;
  title: string;
  minimum: number;
  maximum: number;
  units: SelectableUnit[];
}

/** "required" keeps to each group's minimum and maximum. "override" lifts them. */
export type UnitsRequired = "required" | "override";

/** The unit choices for one learning aim. */
export interface AimUnitSelection {
  aimId: string;
  aimName: string;
  unitsRequired: UnitsRequired;
  groups: UnitGroup[];
}

/** A chosen unit with its weighting and dates. */
export interface UnitSchedule {
  id: string;
  name: string;
  /** `null` until a weighting is typed in. */
  weighting: number | null;
  plannedStartDate: string;
  actualStartDate: string;
  plannedEndDate: string;
}

export type UnitDates = Pick<
  UnitSchedule,
  "plannedStartDate" | "actualStartDate" | "plannedEndDate"
>;

/** The units of one learning aim, for the Units page. */
export interface AimUnits {
  aimId: string;
  aimName: string;
  units: UnitSchedule[];
}
