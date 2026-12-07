/** Types for the pages under "Forms & Templates". Dates are "YYYY-MM-DD". */

export interface NamedOption {
  id: string;
  name: string;
}

/** An assessment criterion, such as "[1.2] Describe the organisational structure". */
export interface Criterion {
  id: string;
  code: string;
  text: string;
}

/** Row of the Learning Activity Templates list. */
export interface LearningActivityTemplateSummary {
  id: string;
  centreTemplateName: string;
  learningAim: NamedOption;
  qualificationTemplateId: string;
  /** Primary learning activity method, e.g. "Assignment". */
  method: string;
}

export type EvidenceProvision = "holistic" | "separate";

/** Everything shown when a learning activity template is viewed or assigned. */
export interface LearningActivityTemplate extends LearningActivityTemplateSummary {
  learningActivityName: string;
  isAvailableInMobileApp: boolean;
  taskDetails: string;
  secondaryMethods: string[];
  /** `null` when the template is not locked down. */
  lockedLearningAimId: string | null;
  lockedFrameworkId: string | null;
  evidenceProvision: EvidenceProvision;
  /** Unit and outcome labels shown beside the criteria. */
  criteriaTags: string[];
  criteria: Criterion[];
}

export interface TemplateListFilters {
  learningAimId: string;
  qualificationTemplateId: string;
  search: string;
}

/** A learner who can be given a template. */
export interface AssignableLearner {
  id: string;
  name: string;
  avatarUrl?: string;
  cohortId: string;
  isAlreadyAssigned: boolean;
  /** True when the learner studies a unit the template covers. */
  studiesTemplateUnit: boolean;
  /** True when the learner already has one of the template's activities set. */
  hasTemplateActivities: boolean;
}

/** A branch or leaf of the criteria picker. Leaves are criteria that can be ticked. */
export interface CriteriaNode {
  id: string;
  label: string;
  children?: CriteriaNode[];
}

/** One line of the report shown after assigning a learning activity. */
export interface GeneratedActivity {
  learnerId: string;
  learnerName: string;
  /** Short code of the activity created for the learner, e.g. "PD1". */
  activityCode: string;
  assignedBy: string;
}

export interface TemplateResource {
  name: string;
  url: string;
}

/** A task inside a Plan Of Activity/action template. */
export interface PlanTask {
  id: string;
  /** One entry per line of the learner's instructions. */
  instructions: string[];
  unit: { id: string; label: string };
  method: string;
  startBy: string;
  mapEvidence: string;
  resources: TemplateResource[];
  /** Set once the task is scheduled. */
  startDate: string | null;
  dueDate: string | null;
}

export interface PlanTemplateSummary {
  id: string;
  /** Name the centre uses, e.g. "Administrative Operations Level 3". */
  centreName: string;
  /** Name the learner sees. */
  learnerName: string;
}

export interface PlanTemplate extends PlanTemplateSummary {
  planName: string;
  tasks: PlanTask[];
  /** Forms offered under "Additional Information". */
  additionalForms: NamedOption[];
}

export interface LearningOutcome {
  id: string;
  code: string;
  /** How the list at the top names the outcome, e.g. "Ref 1". Defaults to the code. */
  ref?: string;
  title: string;
  criteria: { code: string; text: string }[];
  /** Notes on what the outcome covers, when the unit gives any. */
  range?: string[];
}

/** A unit of a qualification with its outcomes and criteria. */
export interface UnitDetail {
  id: string;
  code: string;
  title: string;
  framework: string;
  outcomes: LearningOutcome[];
}

/** Visit details shown when a plan is assigned. */
export interface PlanVisit {
  title: string;
  date: string;
  isFaceToFace: boolean;
  learnerStatus: string;
  outcome: string | null;
  next: {
    visitType: string;
    isFaceToFace: boolean;
    location: string;
    startDate: string;
    endDate: string;
    /** Times as shown, e.g. "12:30". */
    startTime: string;
    endTime: string;
  };
}

export interface WrittenQuestionForm {
  id: string;
  name: string;
}

export type WrittenQuestionMethod = "written-questions" | "cross-mapping";
