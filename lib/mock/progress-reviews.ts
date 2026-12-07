import type {
  ProgressReview,
  ProgressReviewDetail,
  ProgressReviewOptions,
} from "@/types/progress-reviews";

/**
 * Sample data copied from the design.
 * TODO: replace each function with a call to the API.
 */

const REVIEWS: ProgressReview[] = [
  {
    id: "1",
    reviewType: "Progress Review",
    scheduledDate: "2025-02-27",
    actualDate: "2025-06-19",
    status: "started",
    overallProgressPercent: 0,
    unitProgressPercent: 0,
  },
  {
    id: "2",
    reviewType: "Progress Review",
    scheduledDate: "2025-02-27",
    actualDate: null,
    status: "scheduled",
    overallProgressPercent: 0,
    unitProgressPercent: 0,
  },
];

/** A learner's progress reviews. Every learner id returns the same sample. */
export async function getProgressReviews(
  learnerId: string,
): Promise<ProgressReview[]> {
  return learnerId ? REVIEWS : [];
}

export async function getProgressReviewOptions(): Promise<ProgressReviewOptions> {
  return {
    reviewTypes: ["Progress Review", "Gateway Review"],
    tutors: [
      { id: "tahmidul-hassan", name: "Tahmidul Hassan" },
      { id: "joe-arther", name: "Joe Arther" },
    ],
    frequenciesInWeeks: [4, 8, 10, 12],
    planVisitTypes: ["Learners support", "Progress review"],
    learnerStatuses: [
      "None",
      "01. Active on Target",
      "02. Active Behind Target",
    ],
  };
}

/**
 * One review in full. Every review id returns the same sample, so that a
 * review scheduled in the browser can still be opened.
 * TODO: return `null` when the learner has no review with that id.
 */
export async function getProgressReview(
  learnerId: string,
  reviewId: string,
): Promise<ProgressReviewDetail | null> {
  const review = REVIEWS.find(({ id }) => id === reviewId) ?? REVIEWS[0];

  const unit = (id: string, name: string) => ({
    id,
    name,
    progressPercent: 0,
    plannedEndDate: "2025-06-17",
    changePercent: null,
  });

  return {
    id: reviewId,
    reviewType: review.reviewType,
    actualDate: "2025-06-19",
    scheduledAt: "2025-08-14T11:45",
    lastReviewDate: "2025-06-19",
    lsf: null,
    learnerStatus: "None",
    units: [
      unit("epa", "[Unit 01] End Point Assessment"),
      unit("gateway", "[Unit 01] Gateway to End Point Assessment"),
      unit("skills", "[Unit 01] Skills"),
    ],
    overallProgressPercent: 0,
    overallChangePercent: null,
    completedActivities: [],
    signedOffUnits: [],
    signatories: [
      {
        id: `learner-${learnerId}`,
        signerName: "John Doe",
        signerRole: "Learner",
        date: "2025-03-03",
        isSigned: false,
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
    ],
  };
}
