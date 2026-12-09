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

/** A learning aim's card on the Progress page, for one unit of that aim. */
export interface UnitProgressCard {
  /** Id of the unit, for the link to its details. */
  unitId: string;
  aimName: string;
  /** Progress that has been signed off, in percent. */
  actualPercent: number;
  /** The same with learning activities that are still pending counted in. */
  actualWithPendingPercent: number;
  unitProgressPercent: number;
  unitProgressWithPendingPercent: number;
  /** The unit's outcomes, listed in the detailed view. */
  outcomes: { title: string; progressPercent: number }[];
}

/** The Progress page: the aims that have a "Unit 1", those with a "Unit 2", and so on. */
export interface ProgressOverview {
  units: { number: number; cards: UnitProgressCard[] }[];
}

/** An outcome of a unit, with the criteria shown on its tab. */
export interface UnitOutcomeProgress {
  id: string;
  number: number;
  title: string;
  progressPercent: number;
  criteria: GapCriterion[];
}

/** A message about a unit between the trainer and the learner. */
export interface UnitComment {
  id: string;
  /** Names with the role in brackets, e.g. "Tahmidul Hassan (Trainer)". */
  from: string;
  to: string;
  /** ISO date and time, "YYYY-MM-DDTHH:mm". */
  sentAt: string;
  isRead: boolean;
  text: string;
}

/** Everything on the Progress Unit Details page. */
export interface UnitProgressDetail {
  id: string;
  number: number;
  /** "Unit 01" */
  code: string;
  title: string;
  learnerName: string;
  aimName: string;
  awardingBodyRegistration: string;
  /** True once the unit has been signed off. */
  isSigned: boolean;
  /** False while no Internal Quality Assurer is assigned, which blocks sign-off. */
  hasQualityAssurer: boolean;
  /** The units of the same learning aim, for the "Unit" dropdown. */
  aimUnits: { id: string; number: number }[];
  outcomes: UnitOutcomeProgress[];
  relatedActivities: string[];
  attachments: string[];
  comments: UnitComment[];
  /** How the signed-in user is named on a comment they send, and who it goes to. */
  senderName: string;
  recipientName: string;
}
