import {
  isWithinDateRange,
  matchesSharedCriteria,
} from "@/lib/reports/criteria";
import type { ReportCriteriaValues } from "@/lib/reports/types";
import type {
  IqaActionRecord,
  LearnerLoginRecord,
  LearnerTargetRecord,
  LearnerVisitRecord,
  OffTheJobInactivityRecord,
  OffTheJobTargetRecord,
  ProgressReviewRecord,
  ReportFilterOptions,
  ReportRecordBase,
} from "@/types/reports";

/**
 * Sample data copied from the designs.
 * TODO: replace each function with a call to the reports API, passing the
 * criteria through so the filtering happens on the server.
 */

/** Makes `count` copies of a sample row, each with its own id. */
function repeat<Row>(count: number, row: Omit<Row, "id">): Row[] {
  return Array.from(
    { length: count },
    (_, index) => ({ ...row, id: String(index + 1) }) as Row,
  );
}

const SAMPLE_LEARNER: Omit<ReportRecordBase, "id"> = {
  learnerId: "1",
  learnerName: "Mr Rakker Joe",
  tutorId: "1",
  tutorName: "Hassan Tahmidul",
  reportGroupId: null,
  cohortId: null,
  workplaceId: null,
};

export async function getReportFilterOptions(): Promise<ReportFilterOptions> {
  return {
    reportGroups: [],
    cohorts: [],
    workplaces: [],
    tutors: [{ id: "1", name: "Hassan Tahmidul" }],
  };
}

export async function getLearnersLastLoggedIn(
  criteria: ReportCriteriaValues,
): Promise<LearnerLoginRecord[]> {
  const records: LearnerLoginRecord[] = [
    {
      learnerId: "1",
      learnerName: "Mr Rakker Joe",
      lastLoggedInAt: "2025-06-24T14:53:19",
    },
  ];

  return records.filter((record) =>
    isWithinDateRange(record.lastLoggedInAt, criteria),
  );
}

export async function getProgressReviewsDue(
  criteria: ReportCriteriaValues,
): Promise<ProgressReviewRecord[]> {
  const records = repeat<ProgressReviewRecord>(3, {
    ...SAMPLE_LEARNER,
    tutorName: "Mr Rakker Joe",
    uln: null,
    scheduledReviewDate: "2025-02-27",
    actualReviewDate: "2025-06-19",
    tutorSignedDate: "2025-06-19",
    learnerSignedDate: "2025-06-19",
    employerSignedDate: "2025-06-24",
    isLearnerArchived: false,
  });

  return records.filter(
    (record) =>
      matchesSharedCriteria(record, criteria) &&
      (criteria.learner === "all" || !record.isLearnerArchived),
  );
}

const SAMPLE_TARGET: Omit<LearnerTargetRecord, "id"> = {
  ...SAMPLE_LEARNER,
  cohortName: "Business Admin",
  workplaceName: "Default Placement",
  plannedEndDate: "2025-06-19",
  progressPercent: 12,
  targetPercent: 51,
  actualProgressPercent: 0,
  expectedProgressPercent: 52,
  targetDeviation: -52,
  targetStatus: "behind",
};

export async function getLearnersDueToComplete(
  criteria: ReportCriteriaValues,
): Promise<LearnerTargetRecord[]> {
  return repeat<LearnerTargetRecord>(3, SAMPLE_TARGET).filter(
    (record) =>
      matchesSharedCriteria(record, criteria) &&
      isWithinDateRange(record.plannedEndDate, criteria),
  );
}

export async function getLearnersOnTarget(
  criteria: ReportCriteriaValues,
): Promise<LearnerTargetRecord[]> {
  return repeat<LearnerTargetRecord>(2, SAMPLE_TARGET).filter(
    (record) =>
      matchesSharedCriteria(record, criteria) &&
      (!criteria.targetProgress ||
        record.targetStatus === criteria.targetProgress),
  );
}

/** Completed and planned visits share one shape, so they share sample rows. */
export async function getLearnerVisits(
  criteria: ReportCriteriaValues,
): Promise<LearnerVisitRecord[]> {
  const records = repeat<LearnerVisitRecord>(2, {
    ...SAMPLE_LEARNER,
    visitType: "face-to-face",
    date: "2025-06-19",
    location: "242 Pennyall rd",
    expectedProgressPercent: null,
    isCancelled: false,
  });

  return records.filter(
    (record) =>
      matchesSharedCriteria(record, criteria) &&
      isWithinDateRange(record.date, criteria) &&
      (!criteria.visitType || record.visitType === criteria.visitType) &&
      (criteria.cancelled === "all" || !record.isCancelled),
  );
}

export async function getIqaActions(
  criteria: ReportCriteriaValues,
): Promise<IqaActionRecord[]> {
  const descriptions = [
    "Insufficient Feedback",
    "Insufficient Feedback",
    "Evidence not present",
    "Feedback not present",
    "Good Judgement",
  ];
  const records: IqaActionRecord[] = descriptions.map((description, index) => ({
    id: String(index + 1),
    description,
    timesUsed: 0,
    lastUsedOn: "2025-06-01",
  }));

  return records.filter((record) =>
    isWithinDateRange(record.lastUsedOn, criteria),
  );
}

export async function getOffTheJobTargets(
  criteria: ReportCriteriaValues,
): Promise<OffTheJobTargetRecord[]> {
  const records = repeat<OffTheJobTargetRecord>(2, {
    ...SAMPLE_LEARNER,
    tutorName: "Hassan Rakker",
    className: "Business Admin",
    placementName: "Default Placement",
    targetOtjHours: 0,
    plannedOtjHours: 400,
    actualOtjHours: 77.3,
    expectedOtjHoursToDate: 206.59,
    deviation: -129.29,
    targetDeviation: 51.92,
    targetStatus: "behind",
  });

  return records.filter(
    (record) =>
      matchesSharedCriteria(record, criteria) &&
      (!criteria.targetProgress ||
        record.targetStatus === criteria.targetProgress),
  );
}

export async function getOffTheJobInactivity(
  criteria: ReportCriteriaValues,
): Promise<OffTheJobInactivityRecord[]> {
  const records = repeat<OffTheJobInactivityRecord>(1, {
    ...SAMPLE_LEARNER,
    uln: null,
    mainLearningAim: "Business Administrator Apprenticeship Standard",
    learnerStatus: "01. Active on Target",
    progressPercent: 0,
    lastLearningActivityAt: "2025-02-10T19:29:09",
    lastLearningActivityPlanAt: "2025-02-10T00:00:00",
    lastCompletedProgressReviewAt: "2025-02-10T20:00:34",
    lastOtjActivityAt: "2025-02-08T18:15:00",
    daysSinceOtjActivity: 136,
    isOnBreakInLearning: false,
    inactivityStatus: "over-4-weeks",
  });

  return records.filter(
    (record) =>
      matchesSharedCriteria(record, criteria) &&
      (!criteria.status || record.inactivityStatus === criteria.status),
  );
}
