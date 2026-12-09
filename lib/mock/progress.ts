import { isOwnPortfolio } from "@/config/learner-portfolio";
import type {
  GapNode,
  LearningGrowth,
  LearningJourney,
  ProgressOverview,
  Scorecard,
  ScorecardCriterion,
  ScorecardSummary,
  UnitProgressCard,
  UnitProgressDetail,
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

const GATEWAY_OUTCOMES = [
  {
    title: "Mock Knowledge Test",
    criterion: "1.1 The learner has passed their mock knowledge test",
  },
  {
    title: "Portfolio Based Mock Interview",
    criterion:
      "2.1 The learner has completed their portfolio and passed their mock interview",
  },
  {
    title: "Project/Improvement Presentation",
    criterion:
      "3.1 The learner has completed their project and passed their mock presentation",
  },
  {
    title: "EPA Confirmation",
    criterion:
      "4.1 Employer, learner and training provider all agree the learner is prepared for their end point assessment",
  },
];

/** The learning aims that have each unit number. Ids are "<aim>-<unit number>". */
const AIMS_BY_UNIT: Record<number, [aimId: string, aimName: string][]> = {
  1: [
    ["gateway", "Business Administrator Gateway to End Point"],
    ["epa", "~ Business Administrator End Point Assessment"],
    ["standard", "Business Administrator Apprenticeship Standard"],
    [
      "fs-english",
      "NCFE Level 2 Functional Skills Qualification in English (September 2019)",
    ],
    [
      "fs-maths",
      "NCFE Level 2 Functional Skills Qualification in Math (September 2019)",
    ],
  ],
  2: [["standard", "Business Administrator Apprenticeship Standard"]],
  3: [["standard", "Business Administrator Apprenticeship Standard"]],
};

function toCard(
  [aimId, aimName]: [string, string],
  unitNumber: number,
): UnitProgressCard {
  return {
    unitId: `${aimId}-${unitNumber}`,
    aimName,
    actualPercent: 0,
    actualWithPendingPercent: 12,
    unitProgressPercent: 51,
    unitProgressWithPendingPercent: 58,
    outcomes: GATEWAY_OUTCOMES.map(({ title }) => ({
      title,
      progressPercent: 0,
    })),
  };
}

/** The Progress page. Every learner id returns the same sample. */
export async function getProgressOverview(
  learnerId: string,
): Promise<ProgressOverview> {
  return {
    units: learnerId
      ? Object.entries(AIMS_BY_UNIT).map(([number, aims]) => ({
          number: Number(number),
          cards: aims.map((aim) => toCard(aim, Number(number))),
        }))
      : [],
  };
}

/**
 * One unit in full. The id says which aim and unit number it is. The outcomes
 * and comments are the same sample for every unit.
 * Returns `null` when the id is not one of the units on the Progress page.
 */
export async function getProgressUnit(
  learnerId: string,
  unitId: string,
): Promise<UnitProgressDetail | null> {
  const separator = unitId.lastIndexOf("-");
  const aimId = unitId.slice(0, separator);
  const number = Number(unitId.slice(separator + 1));
  const aim = AIMS_BY_UNIT[number]?.find(([id]) => id === aimId);
  if (!aim) return null;

  // The two designs differ: the learner's shows a signed unit, the trainer's
  // one that is waiting for an Internal Quality Assurer.
  const isOwn = isOwnPortfolio(learnerId);
  const learner = "John Doe (Learner)";

  return {
    id: unitId,
    number,
    code: `Unit ${String(number).padStart(2, "0")}`,
    title: "Gateway to End Point Assessment",
    learnerName: "John Doe",
    aimName: aim[1],
    awardingBodyRegistration: "Pending",
    isSigned: isOwn,
    hasQualityAssurer: isOwn,
    aimUnits: Object.entries(AIMS_BY_UNIT)
      .filter(([, aims]) => aims.some(([id]) => id === aimId))
      .map(([unitNumber]) => ({
        id: `${aimId}-${unitNumber}`,
        number: Number(unitNumber),
      })),
    outcomes: GATEWAY_OUTCOMES.map(({ title, criterion }, index) => ({
      id: `outcome-${index + 1}`,
      number: index + 1,
      title,
      progressPercent: 0,
      criteria: [
        {
          id: `${learnerId}-${unitId}-${index + 1}.1`,
          label: criterion,
          kind: "criteria",
          evidenceCodes: [],
          progress: "not-required",
        },
      ],
    })),
    relatedActivities: [],
    attachments: [],
    comments: [
      {
        id: "1",
        from: "Tahmidul Hassan (Trainer)",
        to: "John Doe (Learner)",
        sentAt: "2025-02-10T19:49",
        isRead: false,
        text: "Good job",
      },
    ],
    // A comment goes from whoever is signed in to the other of the two.
    senderName: isOwn ? learner : "Joe Arther (Trainer)",
    recipientName: isOwn ? "Tahmidul Hassan (Trainer)" : learner,
  };
}
