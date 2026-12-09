import type { IqaDashboardData } from "@/types/iqa-dashboard";

/**
 * Sample figures copied from the design.
 * TODO: replace with a call to the IQA dashboard API.
 */
export async function getIqaDashboardData(): Promise<IqaDashboardData> {
  const people = [
    { id: "1", name: "John Doe", daysRemaining: -7 },
    { id: "2", name: "Rajeal Jaw", daysRemaining: 13 },
    { id: "3", name: "Rusty Thorbern", daysRemaining: 45 },
  ];

  return {
    resubmissions: people,
    completedVisitsProgress: 70,
    plannedVisitsProgress: 70,
    iqaActionsRequired: 1,
    learnersDueToComplete: people,
    tasksDue: { immediately: 2, thisWeek: 0, nextWeek: 3, inTwoWeeks: 1 },
    trainerCaseloads: {
      overdue: 3,
      next7Days: 6,
      days7To14: 6,
      days14To28: 12,
    },
    unitsToSample: { immediately: 2, thisWeek: 0, nextWeek: 3, inTwoWeeks: 1 },
  };
}
