import { LEARNING_METHODS } from "@/config/learning-methods";
import type { NamedOption } from "@/types/templates";
import type {
  NewPlanDefaults,
  PlanFormOptions,
  ScheduledVisit,
  VisitFilters,
} from "@/types/visits";

/**
 * Sample data copied from the design.
 * TODO: replace each function with a call to the API.
 */

const VISITS: ScheduledVisit[] = [
  {
    id: "1",
    date: "2025-02-27",
    startTime: "00:00",
    endTime: "00:00",
    visitType: "remote",
    location: "Remote",
    plannedActivities: ["Progress Review"],
    actualActivities: [],
  },
];

/** Learners the trainer can switch between on the Visits page. */
export async function getVisitLearners(): Promise<NamedOption[]> {
  return [{ id: "1", name: "John Doe" }];
}

/** A learner's visits, newest first. Every learner id returns the same sample. */
export async function getScheduledVisits(
  learnerId: string,
  filters: VisitFilters,
): Promise<ScheduledVisit[]> {
  const { dateFrom, dateTo, visitType } = filters;

  // ISO dates sort like text, so they can be compared as strings.
  return VISITS.filter(
    (visit) =>
      (!dateFrom || visit.date >= dateFrom) &&
      (!dateTo || visit.date <= dateTo) &&
      (!visitType || visit.visitType === visitType),
  );
}

export async function getPlanFormOptions(): Promise<PlanFormOptions> {
  return {
    learnerStatuses: [
      "Assignment",
      "01. Active on Target",
      "02. Active Behind Target",
    ],
    outcomes: ["Not set", "Completed", "Cancelled"],
    startByOptions: ["Learner", "Trainer"],
    methods: ["Assignment", ...LEARNING_METHODS],
  };
}

/** Starting values of a new plan for the learner. */
export async function getNewPlanDefaults(
  learnerId: string,
): Promise<NewPlanDefaults> {
  return {
    visit: {
      visitType: "face-to-face",
      location: "",
      title: "UI Design for one file",
      learnerStatus: "Assignment",
      outcome: "Not set",
      date: "2025-01-03",
    },
    nextVisit: {
      isPlanned: true,
      visitType: "face-to-face",
      location: "",
      startDate: "",
      endDate: "",
      startTime: "",
      endTime: "",
    },
    taskDate: "2024-12-27",
    signatories: [
      {
        id: `learner-${learnerId}`,
        signerName: "John Doe",
        signerRole: "Learner",
        date: "2025-03-03",
        isSigned: true,
        canSign: false,
      },
      {
        id: "trainer",
        signerRole: "Trainer",
        date: "2025-03-04",
        isSigned: true,
        canSign: true,
      },
      {
        id: "employer",
        signerRole: "Employer",
        isSigned: false,
        canSign: false,
      },
      {
        id: "eqa",
        signerRole: "External Quality Assurer",
        isSigned: false,
        canSign: false,
      },
    ],
  };
}

/** Completed criteria by learner id. The sample learners have none yet. */
const COMPLETED_CRITERIA: Record<string, string[]> = {};

/**
 * Ids of the criteria the learner has already completed. They are left out
 * when "Incomplete Criteria" is chosen in the Select Outcome dialog.
 */
export async function getCompletedCriteriaIds(
  learnerId: string,
): Promise<string[]> {
  return COMPLETED_CRITERIA[learnerId] ?? [];
}
