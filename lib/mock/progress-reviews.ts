import type {
  ProgressReview,
  ProgressReviewDetail,
  ProgressReviewOptions,
  ReviewRecord,
} from "@/types/progress-reviews";

/**
 * Sample data copied from the design.
 * TODO: replace each function with a call to the API.
 */

const SIGNED_REVIEW_ID = "3";
const CANCELLED_REVIEW_ID = "cancelled-1";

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
  {
    id: SIGNED_REVIEW_ID,
    reviewType: "Progress Review",
    scheduledDate: "2025-01-08",
    actualDate: "2025-01-03",
    status: "signed-by-learner",
    overallProgressPercent: 51,
    unitProgressPercent: 51,
  },
];

const SAMPLE_RECORD = {
  unitsCovered: [
    "[Unit 01]",
    "[Unit 01]",
    "[01]",
    "[01]",
    "[Unit 01]",
    "[Unit 02]",
  ],
  date: "2025-01-03",
  reviewType: "Progress Review",
  reviewedBy: "Will Doe",
  learnerSignedDate: "2025-02-10",
};

/** Ids of the reviews that can only be looked at: the signed one and the cancelled one. */
const READ_ONLY_IDS = [SIGNED_REVIEW_ID, CANCELLED_REVIEW_ID];

/**
 * The learner's signed progress reviews, for the pop-up on the portfolio.
 * TODO: replace with a call to the API for `learnerId`.
 */
export async function getSignedReviews(
  learnerId: string,
): Promise<ReviewRecord[]> {
  return learnerId ? [{ ...SAMPLE_RECORD, id: SIGNED_REVIEW_ID }] : [];
}

/**
 * The learner's cancelled progress reviews, for the pop-up on the portfolio.
 * TODO: replace with a call to the API for `learnerId`.
 */
export async function getCancelledReviews(
  learnerId: string,
): Promise<ReviewRecord[]> {
  return learnerId ? [{ ...SAMPLE_RECORD, id: CANCELLED_REVIEW_ID }] : [];
}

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

  if (READ_ONLY_IDS.includes(reviewId))
    return getSignedReview(learnerId, reviewId);

  const unit = (id: string, name: string) => ({
    id,
    name,
    progressPercent: 0,
    plannedEndDate: "2025-06-17",
    changePercent: null,
  });

  return {
    id: reviewId,
    isSigned: false,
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
    attachments: [],
    comments: [],
    trainerName: "Joe Arther",
    learnerName: "John Doe",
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

/** The signed review of the design. It is read-only. */
function getSignedReview(
  learnerId: string,
  reviewId: string,
): ProgressReviewDetail {
  const unit = (id: string, name: string) => ({
    id,
    name,
    progressPercent: 51,
    plannedEndDate: "2025-01-03",
    changePercent: null,
  });
  const signatory = (id: string, signerRole: string) => ({
    id,
    signerRole,
    isSigned: false,
    canSign: false,
  });

  return {
    id: reviewId,
    isSigned: true,
    reviewType: "Progress Review",
    actualDate: "2025-01-03",
    scheduledAt: "2025-01-08T00:00",
    lastReviewDate: null,
    lsf: null,
    learnerStatus: "01. Active on Target",
    units: [
      unit("epa", "[Unit 01] End Point Assessment"),
      unit("gateway", "[Unit 01] Gateway to End Point Assessment"),
      unit(
        "fs-english",
        "[01] NCFE Level 2 Functional Skills Qualification in English",
      ),
    ],
    overallProgressPercent: 51,
    overallChangePercent: null,
    completedActivities: ["AS1", "FSE1"],
    signedOffUnits: [],
    attachments: [],
    comments: [
      {
        id: "1",
        fromName: "Tahmidul Hassan",
        fromRole: "Trainer",
        toName: "John doe",
        toRole: "Learner",
        sentAt: "2025-02-10T19:49",
        isRead: false,
        text: "Good job",
      },
    ],
    trainerName: "Joe Arther",
    learnerName: "John Doe",
    signatories: [
      {
        ...signatory(`learner-${learnerId}`, "Learner"),
        signerName: "John Doe",
        date: "2025-03-03",
        isSigned: true,
      },
      {
        ...signatory("trainer", "Trainer"),
        date: "2025-03-04",
        isSigned: true,
      },
      signatory("employer", "Employer"),
      signatory("eqa", "External Quality Assurer"),
    ],
  };
}
