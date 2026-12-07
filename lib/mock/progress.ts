import type {
  GapNode,
  LearningGrowth,
  LearningJourney,
  Scorecard,
  ScorecardCriterion,
  ScorecardSummary,
} from "@/types/progress";

/**
 * Sample data copied from the design.
 * TODO: replace each function with a call to the API.
 */

const YEAR_2025 = Array.from(
  { length: 12 },
  (_, month) => `2025-${String(month + 1).padStart(2, "0")}`,
);

/** The gap analysis tree: learning aims, units, sections, then criteria. Every learner id returns the same sample. */
export async function getGapAnalysis(learnerId: string): Promise<GapNode[]> {
  const aim = (
    id: string,
    label: string,
    children: GapNode[] = [],
  ): GapNode => ({
    id,
    label,
    children,
  });

  return [
    aim("standard", "Business Administrator Apprenticeship Standard", [
      {
        id: "standard-unit-01",
        label: "[Unit 01] Skills",
        children: [
          {
            id: "standard-unit-01-it",
            label: "[1] IT",
            criteria: [
              {
                id: `${learnerId}-1.1a`,
                label:
                  "1.1a. Skilled in the use of multiple IT packages and systems relevant to the organisation in order to: Write letters or email",
                kind: "criteria",
                evidenceCodes: ["PRJ 1", "Q1"],
                progress: "counting",
              },
              {
                id: `${learnerId}-1.1b`,
                label: "1.1b Create proposals",
                kind: "criteria",
                evidenceCodes: ["AS 2"],
                progress: "not-required",
              },
              {
                id: `${learnerId}-1.1c`,
                label: "1.1c Perform financial processes",
                kind: "criteria",
                evidenceCodes: ["PRJ 1", "Q1", "AS 1"],
                progress: "none",
              },
              {
                id: `${learnerId}-1.1d`,
                label: "1.1d Record and analyse data",
                kind: "criteria",
                evidenceCodes: ["PRJ 1"],
                progress: "pending",
              },
            ],
          },
          {
            id: "standard-unit-01-records",
            label: "[2] Record and Document Production",
            criteria: [],
          },
          {
            id: "standard-unit-01-decisions",
            label: "[3] Decision Making",
            criteria: [],
          },
        ],
      },
      aim("standard-unit-02", "[Unit 02] Knowledge"),
      aim("standard-unit-03", "[Unit 03] Behaviours"),
    ]),
    aim("gateway", "Business Administrator Gateway to End Point"),
    aim(
      "fs-english",
      "NCFE Level 2 Functional Skills Qualification in English (September 2019)",
    ),
    aim(
      "fs-maths",
      "NCFE Level 2 Functional Skills Qualification in Mathematics (September 2019)",
    ),
    aim("epa", "~ Business Administrator End Point Assessment"),
  ];
}

/** Monthly figures for the Learning Journey chart. The numbers are made up to match the design's shape. */
export async function getLearningJourney(
  learnerId: string,
): Promise<LearningJourney> {
  return {
    months: learnerId ? YEAR_2025 : [],
    series: {
      "learning-activity": [0, 62, 84, 50, 45, 46, 4, 12, 58, 14, 2, 0],
      plan: [0, 26, 58, 100, 55, 44, 24, 26, 48, 73, 12, 0],
      review: [0, 52, 56, 28, 24, 26, 14, 26, 52, 24, 10, 0],
      unit: [0, 10, 18, 30, 32, 40, 44, 48, 55, 60, 64, 66],
      progress: [0, 6, 14, 22, 30, 36, 40, 46, 54, 60, 66, 70],
      target: [8, 17, 25, 33, 42, 50, 58, 67, 75, 83, 92, 100],
      threshold: [0, 9, 17, 25, 34, 42, 50, 59, 67, 75, 84, 92],
    },
  };
}

/** A learner's scorecards, newest first. */
export async function getScorecards(
  learnerId: string,
): Promise<ScorecardSummary[]> {
  return learnerId
    ? [
        {
          id: "2",
          name: "Scorecard 2",
          status: "draft",
          submittedOn: "2025-02-05",
        },
        {
          id: "1",
          name: "Scorecard 1",
          status: "completed",
          submittedOn: "2025-02-05",
        },
      ]
    : [];
}

/** Average scores by month, per unit. The numbers are made up to match the design's shape. */
export async function getLearningGrowth(
  learnerId: string,
): Promise<LearningGrowth> {
  return {
    months: learnerId ? YEAR_2025 : [],
    units: [
      {
        id: "skills",
        name: "Skills",
        scores: [1.5, 3.1, 3.5, 2.3, 4, 5.6, 6.2, 7, 5.6, 6.1, 6.7, 4.4],
      },
      {
        id: "knowledge",
        name: "Knowledge",
        scores: [2, 2.4, 3, 3.2, 3.8, 4.5, 4.9, 5.2, 6, 6.1, 6.2, 6.8],
      },
      {
        id: "behaviours",
        name: "Behaviours",
        scores: [3, 3.6, 4.2, 4, 5.1, 6.4, 7, 7.6, 7.2, 7.8, 8, 8.4],
      },
    ],
  };
}

const IT_CRITERIA = [
  "1.1a- Skilled in the use of multiple IT packages and systems relevant to the organization in order to:",
  "1.1b - Create proposals",
  "1.1c - Perform financial processes",
  "1.1d - Record and analyse data",
  "1.2 - Examples include ms office or equivalent packages",
  "1.3 - Able to choose the most appropriate IT solution to suit the business problem",
  "1.4 - Able to update and review databases, record information and produce data analysis where required",
];

function sampleCriteria(groupId: string): ScorecardCriterion[] {
  return IT_CRITERIA.map((label, index) => ({
    id: `${groupId}-${index + 1}`,
    label,
    previousScore: 9,
    // Only the first line has been scored on the sample scorecard.
    currentScore: index === 0 ? 10 : 0,
    hasNewJournalEntries: index === 2,
  }));
}

/**
 * One scorecard in full. "1" is the completed one. Any other id is a draft.
 * TODO: return `null` when the learner has no scorecard with that id.
 */
export async function getScorecard(
  learnerId: string,
  scorecardId: string,
): Promise<Scorecard | null> {
  const isCompleted = scorecardId === "1";
  const summaries = await getScorecards(learnerId);
  const number = /^\d+$/.test(scorecardId)
    ? scorecardId
    : String(summaries.length + 1);

  return {
    id: scorecardId,
    name: `Scorecard ${number}`,
    status: isCompleted ? "completed" : "draft",
    sections: [
      {
        id: "skills",
        name: "Skills",
        groups: [
          { id: "it", title: "1. IT", criteria: sampleCriteria("it") },
          {
            id: "records",
            title: "2. Record and Document Production",
            criteria: sampleCriteria("records"),
          },
        ],
      },
      { id: "knowledge", name: "Knowledge", groups: [] },
      { id: "behaviours", name: "Behaviours", groups: [] },
    ],
  };
}
