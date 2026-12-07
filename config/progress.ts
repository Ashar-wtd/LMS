import type { GapProgress, JourneySeriesId } from "@/types/progress";

interface GapProgressStyle {
  letter: string;
  label: string;
  /** Background and text colour of the square. */
  className: string;
}

/** The four gap analysis states, in the order the key lists them. */
export const GAP_PROGRESS_STYLES: Record<GapProgress, GapProgressStyle> = {
  counting: {
    letter: "C",
    label: "Counting towards progress",
    className: "bg-emerald-300 text-emerald-950",
  },
  pending: {
    letter: "P",
    label:
      "Progress pending (Covered by a learning activity but not yet signed)",
    className: "bg-amber-200 text-amber-950",
  },
  "not-required": {
    letter: "N",
    label: "Not required to count towards progress",
    className: "bg-red-300 text-red-950",
  },
  none: {
    letter: "X",
    label: "No progress (Not covered by a learning activity)",
    className: "bg-neutral-200 text-neutral-900",
  },
};

/**
 * Line colours for charts, in a fixed order. The set was checked for people
 * with colour-blindness, so take colours from the front and do not reorder.
 */
export const SERIES_COLORS = [
  "#257de0",
  "#f47230",
  "#00b894",
  "#f2a600",
  "#ee7fac",
  "#008a17",
  "#6a4ce2",
];

/** Which tick box on the Learning Journey page shows a line. */
export type JourneyGroup = "activities" | "actual" | "target";

interface JourneySeries {
  id: JourneySeriesId;
  label: string;
  group: JourneyGroup;
}

/** The Learning Journey lines, in legend order. Each keeps its colour whatever is shown. */
export const JOURNEY_SERIES: JourneySeries[] = [
  { id: "learning-activity", label: "Learning Activity", group: "activities" },
  { id: "plan", label: "Plan Of Activity/action", group: "activities" },
  { id: "review", label: "Review", group: "activities" },
  { id: "unit", label: "Unit", group: "activities" },
  { id: "progress", label: "Progress", group: "actual" },
  { id: "target", label: "Target Progress", group: "target" },
  { id: "threshold", label: "Red-Amber threshold", group: "target" },
];

export const JOURNEY_GROUP_LABELS: Record<JourneyGroup, string> = {
  actual: "Show actual progress",
  target: "Show target progress",
  activities: "Show activities",
};

/** Highest score a criterion can be given on a scorecard. */
export const MAX_SCORE = 10;

/** "Grading Instructions": what each range of scores means. */
export const GRADING_BANDS = [
  { range: "1-3", label: "Little", className: "bg-red-200 text-red-950" },
  {
    range: "4-6",
    label: "Some experience",
    className: "bg-yellow-200 text-yellow-950",
  },
  {
    range: "7-8",
    label: "Experienced",
    className: "bg-orange-200 text-orange-950",
  },
  {
    range: "9-10",
    label: "Very Experienced",
    className: "bg-green-200 text-green-950",
  },
];
