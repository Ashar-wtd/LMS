/** Types for the pages under the portfolio's "Progress" tab. */

/** How a criterion stands in the gap analysis. Each has a letter in the key. */
export type GapProgress = "counting" | "pending" | "not-required" | "none";

/** What kind of line a criterion is, for the "Based on" filter. */
export type GapCriterionKind = "criteria" | "range" | "knowledge" | "scope";

export interface GapCriterion {
  id: string;
  label: string;
  kind: GapCriterionKind;
  /** Short codes of the learning activities that cover it, e.g. "PRJ 1". */
  evidenceCodes: string[];
  progress: GapProgress;
}

/** A line of the gap analysis tree: a learning aim, a unit, or a section holding criteria. */
export interface GapNode {
  id: string;
  label: string;
  children?: GapNode[];
  criteria?: GapCriterion[];
}

/** "" in either filter means "show all". */
export interface GapFilters {
  basedOn: GapCriterionKind | "";
  status: "completed" | "not-completed" | "not-required" | "";
}

/** The lines the Learning Journey chart can draw. */
export type JourneySeriesId =
  | "learning-activity"
  | "plan"
  | "review"
  | "unit"
  | "progress"
  | "target"
  | "threshold";

/** Monthly figures for the Learning Journey chart, in percent. */
export interface LearningJourney {
  /** The months along the bottom, "YYYY-MM", oldest first. */
  months: string[];
  /** One value per month for each line. */
  series: Record<JourneySeriesId, number[]>;
}

export type ScorecardStatus = "draft" | "completed";

/** One line of the Scorecards list. */
export interface ScorecardSummary {
  id: string;
  name: string;
  status: ScorecardStatus;
  /** ISO date the scorecard was last submitted or saved. */
  submittedOn: string;
}

/** Average scores by month for the Learning Growth chart. */
export interface LearningGrowth {
  /** "YYYY-MM", oldest first. */
  months: string[];
  /** One score per month for each unit. `null` where there was no scorecard. */
  units: { id: string; name: string; scores: (number | null)[] }[];
}

export interface ScorecardCriterion {
  id: string;
  label: string;
  /** Score on the previous scorecard, or `null` when there was none. */
  previousScore: number | null;
  /** 0 means "not scored yet". Otherwise 1 to 10. */
  currentScore: number;
  /** True when the learner has written journal entries since the last scorecard. */
  hasNewJournalEntries: boolean;
}

export interface ScorecardGroup {
  id: string;
  title: string;
  criteria: ScorecardCriterion[];
}

export interface ScorecardSection {
  id: string;
  name: string;
  groups: ScorecardGroup[];
}

/** A scorecard in full, for the page where it is scored. */
export interface Scorecard {
  id: string;
  name: string;
  status: ScorecardStatus;
  sections: ScorecardSection[];
}
