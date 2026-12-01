import type { LearnerProgress } from "@/types/learner-dashboard";

const SAMPLE_LEARNER = {
  name: "John Doe",
  programme: "Business Admin",
  learningAim: "Business Administrator Apprenticeship Standard",
  cohortId: null,
  progressPercent: 12,
  targetPercent: 51,
  plannedEndDate: "2026-04-19",
  unitsSignedOff: 0,
  unitsTotal: 7,
  isAssignedToMe: true,
  isArchived: false,
};

/**
 * Sample rows copied from the design.
 * TODO: replace with a call to the learner dashboard API.
 */
export async function getLearnerProgress(): Promise<LearnerProgress[]> {
  return [
    {
      ...SAMPLE_LEARNER,
      id: "1",
      targetDeviationPercent: 31,
      nextProgressReviewDate: null,
      isProgressReviewOverdue: false,
      taskCount: 3,
    },
    {
      ...SAMPLE_LEARNER,
      id: "2",
      targetDeviationPercent: -41,
      nextProgressReviewDate: "2025-04-19",
      isProgressReviewOverdue: true,
      taskCount: 2,
    },
    {
      ...SAMPLE_LEARNER,
      id: "3",
      targetDeviationPercent: -41,
      nextProgressReviewDate: "2025-04-14",
      isProgressReviewOverdue: true,
      taskCount: 1,
    },
  ];
}
