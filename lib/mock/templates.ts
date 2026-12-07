import type { FormSignature } from "@/types/learner-forms";
import type {
  AssignableLearner,
  CriteriaNode,
  LearningActivityTemplate,
  LearningActivityTemplateSummary,
  NamedOption,
  PlanTask,
  PlanTemplate,
  PlanTemplateSummary,
  PlanVisit,
  TemplateListFilters,
  UnitDetail,
  WrittenQuestionForm,
} from "@/types/templates";

/**
 * Sample data copied from the designs.
 * TODO: replace each function with a call to the templates API.
 */

const ADMIN_DIPLOMA: NamedOption = {
  id: "75734",
  name: "[75734] VTCT (Skillsfirst) Level 3 Diploma in Administrative Operations (RQF)",
};

const BUSINESS_ADMIN_STANDARD: NamedOption = {
  id: "67215",
  name: "[67215] Business Administrator Apprenticeship Standard [196AS]",
};

const ACTIVITY_TEMPLATES: LearningActivityTemplateSummary[] = [
  "A01",
  "A010",
  "A011",
  "A02",
  "A03",
].map((code) => ({
  id: code.toLowerCase(),
  centreTemplateName: `Administrative Operations Diploma Level 3 - ${code}`,
  learningAim: ADMIN_DIPLOMA,
  qualificationTemplateId: "admin-operations",
  method: "Assignment",
}));

export async function getLearningAims(): Promise<NamedOption[]> {
  return [ADMIN_DIPLOMA, BUSINESS_ADMIN_STANDARD];
}

export async function getQualificationTemplates(): Promise<NamedOption[]> {
  return [{ id: "admin-operations", name: "Administrative Operations" }];
}

export async function getFrameworks(): Promise<NamedOption[]> {
  return [];
}

export async function getLearningActivityTemplates(
  filters: TemplateListFilters,
): Promise<LearningActivityTemplateSummary[]> {
  const query = filters.search.trim().toLowerCase();

  return ACTIVITY_TEMPLATES.filter(
    (template) =>
      (!filters.learningAimId ||
        template.learningAim.id === filters.learningAimId) &&
      (!filters.qualificationTemplateId ||
        template.qualificationTemplateId === filters.qualificationTemplateId) &&
      template.centreTemplateName.toLowerCase().includes(query),
  );
}

export async function getLearningActivityTemplate(
  id: string,
): Promise<LearningActivityTemplate | null> {
  const summary = ACTIVITY_TEMPLATES.find((template) => template.id === id);
  if (!summary) return null;

  return {
    ...summary,
    learningActivityName: "A01 - Understanding the Organisation",
    isAvailableInMobileApp: false,
    taskDetails:
      "To complete Unit A01 - Understanding the Organisation and Stakeholders. When submitting your workbook, you must date and sign the workbook",
    secondaryMethods: ["Product Evidence", "Work Product"],
    lockedLearningAimId: null,
    lockedFrameworkId: null,
    evidenceProvision: "holistic",
    criteriaTags: [
      "[AO1] Understanding the organisation and stakeholders",
      "[LO1] Understand the organisation",
    ],
    criteria: [
      {
        id: "1.1a",
        code: "1.1a",
        text: "Explain the organisation's • Purpose",
      },
      { id: "1.1b", code: "1.1b", text: "• Activities" },
      {
        id: "1.2",
        code: "1.2",
        text: "Describe the way that the political/economic environment shapes the organisation",
      },
    ],
  };
}

export async function getCohorts(): Promise<NamedOption[]> {
  return [
    { id: "business-admin", name: "Business Admin" },
    { id: "customer-service", name: "Customer Service" },
  ];
}

/** Learners who could be given a template. The sample is the same for every template. */
export async function getAssignableLearners(): Promise<AssignableLearner[]> {
  const learner = (
    id: string,
    name: string,
    overrides: Partial<AssignableLearner> = {},
  ): AssignableLearner => ({
    id,
    name,
    cohortId: "business-admin",
    isAlreadyAssigned: false,
    studiesTemplateUnit: true,
    hasTemplateActivities: false,
    ...overrides,
  });

  return [
    learner("aliah-lane", "Aliah Lane"),
    learner("andi-lane", "Andi Lane", { hasTemplateActivities: true }),
    learner("eve-leroy", "Eve Leroy", { isAlreadyAssigned: true }),
  ];
}

/** Who signs a newly assigned template, and today's date for the signature box. */
export async function getTutorSignature(): Promise<FormSignature> {
  return { signerName: "John Doe", signerRole: "Tutor", date: "2025-03-03" };
}

/** Criteria a tutor can map an activity to, grouped by learning aim, unit and section. */
export async function getCriteriaTree(): Promise<CriteriaNode[]> {
  const aim = (id: string, label: string, children: CriteriaNode[] = []) => ({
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
            children: [
              {
                id: "1.1a",
                label:
                  "1.1 a) Skilled in the use of multiple IT packages and systems relevant to the organisation in order to: Write letters or email",
              },
              { id: "1.1b", label: "1.1 b) Create proposals" },
              { id: "1.1c", label: "1.1 c) Perform financial processes" },
            ],
          },
          {
            id: "standard-unit-01-records",
            label: "[2] Record and Document Production",
            children: [],
          },
          {
            id: "standard-unit-01-decisions",
            label: "[3] Decision Making",
            children: [],
          },
        ],
      },
      { id: "standard-unit-02", label: "[Unit 02] Knowledge", children: [] },
      { id: "standard-unit-03", label: "[Unit 03] Behaviours", children: [] },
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
    aim("epa", "~ Business Administrator End Point Assessment", [
      {
        id: "epa-unit-01",
        label: "[Unit 01] End Point Assessment",
        children: [],
      },
    ]),
  ];
}

const AO1_UNIT: UnitDetail = {
  id: "ao1",
  code: "AO1",
  title: "Understanding the organization and stakeholders",
  framework:
    "VTCT (Skillsfirst) Level 3 Diploma in Administrative Operations (RQF)",
  outcomes: [
    {
      id: "lo1",
      code: "LO1",
      title: "Understand the organisation",
      criteria: [
        { code: "1.1a", text: "• Explain the organisation's Purpose" },
        { code: "1.1b", text: "• Activities" },
        { code: "1.1c", text: "• Aims" },
        { code: "1.1d", text: "• Values" },
        { code: "1.1e", text: "• Vision for the future" },
        { code: "1.1f", text: "• Resources" },
        {
          code: "1.2",
          text: "Describe the way that the political/economic environment shapes the organisation",
        },
        { code: "1.3", text: "Describe the organisational structure" },
        {
          code: "1.4",
          text: "Describe how own role benefits the organisation",
        },
        { code: "1.5", text: "Explain how own skillset fits within the team" },
        {
          code: "1.6",
          text: "Describe how own skills supports career progression",
        },
      ],
    },
    {
      id: "lo2",
      code: "LO2",
      title: "Understand the stakeholders",
      criteria: [
        {
          code: "2.1",
          text: "Explain how to identify common goals and potential synergy between stakeholders and an organisation",
        },
        {
          code: "2.2",
          text: "Explain the importance of engaging stakeholders in activities",
        },
      ],
      range: [
        "1. Stakeholders could include:",
        "2.1a) • Internal and external customers",
        "2.1b) • Clients and/or suppliers",
      ],
    },
  ],
};

const SAMPLE_RESOURCE = { name: "OneFile documentation.pdf", url: "#" };

const PLAN_TEMPLATE: PlanTemplate = {
  id: "admin-operations-l3",
  centreName: "Administrative Operations Level 3",
  learnerName:
    "AO2 – Understand administrative legislation, Regulations and Internal Policies",
  planName: "A01 - Understanding the Organisation and Stakeholders",
  additionalForms: [],
  tasks: [
    {
      id: "1",
      instructions: [
        "To attend teaching & learning session on Understanding the Organisation and Stakeholders:",
        "Develop knowledge and understanding of their organisation and the role within it, as well understanding the potential synergy between stakeholders and their organisation",
        "Once attended the teach session, write a reflective account in your learning journal covering:",
        "What you have learnt from the activity.",
        "What sense you can make of it.",
        "How you are going to implement it into job.",
        "What impact this will have on your job.",
      ],
      unit: { id: AO1_UNIT.id, label: "[AO1 - 2 outcomes, 15 criteria]" },
      method: "Assignment",
      startBy: "Learner",
      mapEvidence: "Holistically",
      resources: [SAMPLE_RESOURCE],
      startDate: null,
      dueDate: null,
    },
  ],
};

export async function getPlanTemplates(
  search: string,
): Promise<PlanTemplateSummary[]> {
  const query = search.trim().toLowerCase();

  return [PLAN_TEMPLATE].filter(
    (template) =>
      template.centreName.toLowerCase().includes(query) ||
      template.learnerName.toLowerCase().includes(query),
  );
}

export async function getPlanTemplate(
  id: string,
): Promise<PlanTemplate | null> {
  return id === PLAN_TEMPLATE.id ? PLAN_TEMPLATE : null;
}

export async function getUnitDetail(id: string): Promise<UnitDetail | null> {
  return id === AO1_UNIT.id ? AO1_UNIT : null;
}

/** The visit and scheduled task shown when a plan is assigned. */
export async function getPlanAssignmentDetails(): Promise<{
  visit: PlanVisit;
  tasks: PlanTask[];
  signature: FormSignature;
}> {
  return {
    visit: {
      title: "Plan Of Activity/action - Mon 10/02/2025",
      date: "2025-01-03",
      isFaceToFace: true,
      learnerStatus: "01. Active on Target",
      outcome: null,
      next: {
        visitType: "New visit",
        isFaceToFace: true,
        location: "Google Meet",
        startDate: "2025-01-03",
        endDate: "2025-01-03",
        startTime: "12:30",
        endTime: "13:30",
      },
    },
    tasks: [
      {
        id: "1",
        instructions: ["To take your English Reading Test L2"],
        unit: { id: AO1_UNIT.id, label: "[01 - 1 outcome, 1 criteria]" },
        method: "FS Exam (FSE1)",
        startBy: "Trainer",
        mapEvidence: "Holistically",
        resources: [SAMPLE_RESOURCE],
        startDate: "2025-01-03",
        dueDate: "2025-01-03",
      },
    ],
    signature: {
      signerName: "Joe Arther",
      signerRole: "Trainer",
      date: "2025-03-04",
    },
  };
}

/** Written question forms. Both lists are empty in the design. */
export async function getWrittenQuestionForms(): Promise<{
  tutorForms: WrittenQuestionForm[];
  centreForms: WrittenQuestionForm[];
}> {
  return { tutorForms: [], centreForms: [] };
}
