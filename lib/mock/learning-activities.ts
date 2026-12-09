import { isOwnPortfolio } from "@/config/learner-portfolio";
import { getCriteria } from "@/lib/criteria-tree";
import { getCriteriaTree } from "@/lib/mock/templates";
import type {
  LearningActivityDetail,
  LearningActivityList,
  UnlockOptions,
} from "@/types/learning-activities";

/** Methods offered as primary and secondary method of an activity. */
const METHOD_OPTIONS = [
  "Assignment",
  "FS Prep",
  "Gateway",
  "Observation",
  "Project",
  "Questions",
  "SLC Observation",
  "Teaching and Learning",
];

const SAMPLE_RESOURCE = {
  name: "OneFile documentation.pdf",
  url: "https://example.com/files/onefile-documentation.pdf",
};

/** References of the sample activities that are completed. */
const COMPLETED_REFS = ["AS1", "PRJ1"];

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
 * The learner's cancelled learning activities, for the "Cancellations" pop-up
 * on the portfolio. Sample copied from the design.
 * TODO: replace with a call to the learning activity API for `learnerId`.
 */
export async function getCancelledActivities(
  learnerId: string,
): Promise<Pick<LearningActivityList, "activities" | "plans">> {
  // The sample is the same for every learner, so `learnerId` is not used yet.
  void learnerId;

  const cancelled = {
    date: "2025-01-03",
    method: "Assignment",
    trainerMinutes: 0,
    learnerMinutes: 0,
    planId: null,
    actionRequiredBy: null,
  };

  return {
    activities: [
      { ...cancelled, id: "1", title: "UI UX Design for onefile", ref: "AS1" },
      { ...cancelled, id: "2", title: "UX Design", ref: "PRJ1" },
    ],
    plans: [],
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
  // "new" is the page that starts an activity, not the reference of one.
  if (ref === "NEW") return null;
  const isCompleted = COMPLETED_REFS.includes(ref);
  // Whoever is signed in is the one who can sign next.
  const isLearnerSigningNext = !isCompleted && isOwnPortfolio(learnerId);

  return {
    ref,
    selfStarted: null,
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
    methodOptions: METHOD_OPTIONS,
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
        // In the learner's own portal the activity is still theirs to sign.
        ...(isLearnerSigningNext
          ? { isSigned: false, canSign: true }
          : { date: "2025-03-03", isSigned: true, canSign: false }),
      },
      {
        id: "trainer",
        signerRole: "Trainer",
        isSigned: isCompleted,
        canSign: !isCompleted && !isLearnerSigningNext,
      },
    ],
    trainerName: "Joe Arther",
    learnerName: "John Doe",
  };
}

/**
 * A learning activity the learner is about to start themselves: nothing
 * filled in, with the reference it will get and everything it can be given.
 * TODO: replace with a call to the learning activity API. The server should
 * create the activity when "Start" is pressed and give back its reference.
 */
export async function getNewLearningActivity(
  learnerId: string,
): Promise<LearningActivityDetail> {
  const [criteriaTree, { activities }] = await Promise.all([
    getCriteriaTree(),
    getLearningActivities(learnerId),
  ]);

  return {
    ref: "AS2",
    selfStarted: {
      evidenceRecording: null,
      criteriaTree,
      criteriaIds: [],
      visit: { visitType: "Not Specified", travelMinutes: "" },
      visitTypes: [
        "Not Specified",
        "Face-to-face visit",
        "Remote visit",
        "Telephone call",
      ],
      journalOptions: {
        categories: ["Classroom delivery", "Competition", "Learning Activity"],
        activities: activities.map(({ ref, title }) => ({ ref, title })),
        // The journal can count towards any criterion the activity could.
        criteria: getCriteria(criteriaTree).map(({ id, label }) => ({
          id,
          code: "",
          text: label,
        })),
      },
    },
    isCompleted: false,
    planId: null,
    plannedAssessment: "",
    resources: [],
    title: "",
    primaryMethod: "",
    date: "",
    secondaryMethods: [],
    methodOptions: METHOD_OPTIONS,
    unitId: "skills",
    criteriaTags: [],
    criteria: [],
    evidence: "",
    evidenceFiles: [],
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
        isSigned: false,
        canSign: true,
      },
      { id: "trainer", signerRole: "Trainer", isSigned: false, canSign: false },
    ],
    trainerName: "Joe Arther",
    learnerName: "John Doe",
  };
}
