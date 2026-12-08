import type { ActivityEntry, ActivityFilters } from "@/types/activity";
import type { LearnerPortfolio, LearningAim } from "@/types/learner-portfolio";

const SAMPLE_AIM = {
  currentProgressPercent: 0,
  targetProgressPercent: 0,
  trainerName: "Tahmidul Hassan",
  status: null,
  awardRegistrationNumber: null,
  startDate: "2025-01-30",
  plannedEndDate: "2026-04-19",
  iqaName: null,
};

const SAMPLE_AIM_NAMES = [
  "Business Administrator Apprenticeship Standard",
  "Business Administrator Gateway to End Point",
  "NCFE Level 2 Functional Skills Qualification in English (September 2019)",
  "Business Administrator End Point Assessment",
  "NCFE Level 2 Functional Skills Qualification in Mathematics (September 2019)",
];

const SAMPLE_AIMS: LearningAim[] = SAMPLE_AIM_NAMES.map((name, index) => ({
  ...SAMPLE_AIM,
  id: String(index + 1),
  name,
}));

/**
 * Sample portfolio copied from the design. Every learner id returns the same one.
 * TODO: replace with a call to the learner API, returning `null` for an unknown id.
 */
export async function getLearnerPortfolio(
  learnerId: string,
): Promise<LearnerPortfolio | null> {
  return {
    learnerId,
    learnerName: "John Doe",
    cohort: { id: "business-admin", name: "Business Admin" },
    progressPercent: 70,
    calendarRange: { start: "2025-05-23", end: "2025-05-27" },
    tasksDue: { immediately: 2, thisWeek: 0, nextWeek: 3, inTwoWeeks: 1 },
    planOfActivity: { pending: 1, total: 3 },
    offTheJob: { completedHours: 0, totalHours: 0, statusPercent: 0 },
    nextProgressReviewDate: "2025-02-27",
    workplace: { id: "default", name: "Default Workplace" },
    mentorName: "Josseme",
    phoneNumber: null,
    email: null,
    learningAims: SAMPLE_AIMS,
    profile: {
      placeOfStudyOrWork: null,
      studyOrWorkAddress: null,
      contactTelephone: null,
      contactEmail: "johndoe123@gmail.com",
      documents: [],
    },
    primaryTrainer: { name: "Cris Curtis", isOnline: true },
    safeguarding: { email: "info@primelearning.uk", phone: "+4409988423" },
    counts: {
      plansOfActivity: 1,
      unitSummaries: 6,
      learningActivities: 2,
      progressReviews: 1,
      cancellations: 2,
      witnesses: 5,
    },
  };
}

/**
 * The id of the learner whose name matches the search text, if there is one.
 * TODO: replace with a learner search on the API, limited to the chosen cohort.
 */
export async function findLearnerId(search: string): Promise<string | null> {
  const query = search.trim().toLowerCase();
  if (!query) return null;

  return "john doe".includes(query) ? "1" : null;
}

/** Sample log entries copied from the design. */
const SAMPLE_ACTIVITY: ActivityEntry[] = Array.from(
  { length: 120 },
  (_, index) => ({
    id: String(index + 1),
    occurredAt: "2025-02-07T22:16:40",
    category: "Login",
    description: "JDOE62 logged in",
    portfolio: null,
    userName: "John doe",
  }),
);

/**
 * A learner's activity inside the date range, newest first.
 * TODO: replace with a call to the activity log API for `learnerId`.
 */
export async function getLearnerActivity(
  learnerId: string,
  filters: ActivityFilters,
): Promise<ActivityEntry[]> {
  // The sample is the same for every learner, so `learnerId` is not used yet.
  void learnerId;

  return SAMPLE_ACTIVITY.filter((entry) => {
    const date = entry.occurredAt.slice(0, 10);

    // ISO dates sort alphabetically, so plain comparison works.
    if (filters.dateFrom && date < filters.dateFrom) return false;
    if (filters.dateTo && date > filters.dateTo) return false;
    return true;
  });
}
