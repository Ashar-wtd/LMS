import type { TrainerDashboardData } from "@/types/trainer-dashboard";

/**
 * Sample figures copied from the design.
 * TODO: replace with a call to the trainer dashboard API.
 */
export async function getTrainerDashboardData(): Promise<TrainerDashboardData> {
  return {
    visitRange: { start: "2025-05-22", end: "2025-05-27" },
    completedVisitsProgress: 70,
    plannedVisitsProgress: 70,
    iqaActionsRequired: 1,
    learnersDueToComplete: [
      { id: "1", name: "John Doe", daysRemaining: -7 },
      { id: "2", name: "Russel Jaw", daysRemaining: 11 },
      { id: "3", name: "Rusty Thorbern", daysRemaining: 45 },
    ],
    lastLoggedIn: { over30Days: 3, days8To30: 6, within7Days: 6 },
    learnersOnTarget: { behind: 3, onTarget: 6, ahead: 6 },
    learnersOnTargetOffTheJob: { behind: 3, onTarget: 6, ahead: 6 },
    noOffTheJobActivity: {
      over4Weeks: 3,
      weeks3To4: 6,
      weeks2To3: 6,
      weeks1To2: 3,
      learningBreak: 6,
    },
    progressReviewsDue: {
      overdue: 3,
      next7Days: 6,
      days7To14: 6,
      days14To28: 12,
    },
    tasksDue: { immediately: 3, thisWeek: 0, nextWeek: 3, inTwoWeeks: 1 },
  };
}
