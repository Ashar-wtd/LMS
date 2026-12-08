/** One row of the "Unit Summaries" pop-up: a unit, or a part of one. */
export interface UnitSummary {
  id: string;
  name: string;
  /** Unit whose details "View" opens. See `getProgressDetailPath`. */
  unitId: string;
  /** Percentage from 0 to 100. */
  progressPercent: number;
  /** Role or roles that have to act next, e.g. "Learner/Trainer". */
  actionRequiredBy: string;
}

/** The unit summaries of one learning aim. */
export interface UnitSummaryGroup {
  aimId: string;
  aimName: string;
  units: UnitSummary[];
}
