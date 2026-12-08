import type {
  LearningActivityDetail,
  LearningActivityList,
  UnlockOptions,
} from "@/types/learning-activities";

const SAMPLE_RESOURCE = {
  name: "OneFile documentation.pdf",
  url: "https://example.com/files/onefile-documentation.pdf",
};

/** References of the sample activities that are completed. */
const COMPLETED_REFS = ["AS1"];

/**
 * Sample learning activities copied from the design: one completed, and one
 * set on a plan and still in progress. Every learner gets the same ones.
 * TODO: replace with a call to the learning activity API for `learnerId`.
 */
export async function getLearningActivities(
  learnerId: string,
): Promise<LearningActivityList> {
  return {
    activities: [
      {
        id: "1",
        title: "UI UX Design for onefile",
        ref: "AS1",
        date: "2025-01-03",
        method: "Assignment",
        trainerMinutes: 0,
        learnerMinutes: 0,
        planId: null,
        actionRequiredBy: null,
      },
      {
        id: "2",
        title: "UI Design for one file",
        ref: "FSE1",
        date: "2025-01-03",
        method: "Assignment",
        trainerMinutes: 0,
        learnerMinutes: 0,
        planId: "1",
        actionRequiredBy: "Trainer",
      },
    ],
    plans: [{ id: "1", date: "2025-02-10" }],
    unlock: await getUnlockOptions(learnerId),
  };
}

/**
 * Who a locked learning activity or plan of the learner can be unlocked to.
 * TODO: replace with a call to the API for `learnerId`.
 */
export async function getUnlockOptions(
  learnerId: string,
): Promise<UnlockOptions> {
  void learnerId;

  return {
    defaultTutorName: "Tahmidul Hassan",
    recipients: [
      { id: "rob-bastow", name: "Bastow, Rob", role: "Trainer" },
      { id: "rakker-hassan", name: "Rakker Hassan", role: "Trainer" },
    ],
  };
}

/**
 * One learning activity of a learner. Every reference returns the same sample.
 * TODO: replace with a call to the learning activity API, returning `null`
 * for an unknown reference.
 */
export async function getLearningActivity(
  learnerId: string,
  activityRef: string,
): Promise<LearningActivityDetail | null> {
  const ref = activityRef.toUpperCase();
  const isCompleted = COMPLETED_REFS.includes(ref);

  return {
    ref,
    isCompleted,
    planId: isCompleted ? null : "1",
    plannedAssessment: isCompleted
      ? ""
      : "To take your English Reading Test L2",
    resources: isCompleted ? [] : [SAMPLE_RESOURCE],
    title: "UI Design for one file",
    primaryMethod: "Assignment",
    date: "2025-01-03",
    secondaryMethods: [],
    methodOptions: [
      "Assignment",
      "FS Prep",
      "Gateway",
      "Observation",
      "Project",
      "Questions",
      "SLC Observation",
      "Teaching and Learning",
    ],
    unitId: "skills",
    criteriaTags: ["[Unit 01] Skills", "[1] IT"],
    criteria: [
      { id: "1.1b", code: "1.1b", text: "Create proposals!" },
      { id: "1.1c", code: "1.1c", text: "Perform financial processes" },
    ],
    evidence: isCompleted ? "Lorem ipsum henka han beo jaso" : "",
    evidenceFiles: isCompleted ? [SAMPLE_RESOURCE] : [],
    comments: [],
    timesheet: {
      startDate: "",
      startTime: "",
      trainerMinutes: "",
      learnerMinutes: "",
      isOffTheJob: false,
    },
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
        isSigned: isCompleted,
        canSign: !isCompleted,
      },
    ],
    trainerName: "Joe Arther",
    learnerName: "John Doe",
  };
}
