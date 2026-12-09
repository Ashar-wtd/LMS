import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";
import { getLearningActivities } from "@/lib/mock/learning-activities";
import type { LearnerJournals } from "@/types/journals";

/**
 * The signed-in learner's journals, and what a journal can be given. Sample
 * copied from the design: one journal, "Development task 1".
 * TODO: replace with calls to the journal API.
 */
export async function getOwnJournals(): Promise<LearnerJournals> {
  const { activities } = await getLearningActivities(OWN_PORTFOLIO_ID);

  return {
    learnerName: "John Doe",
    journals: [
      {
        id: "1",
        authorName: "John Doe",
        createdOn: "2025-12-24",
        title: "Development task 1",
        category: "Competition",
        date: "2024-12-27",
        startTime: "10:22",
        durationMinutes: 1280,
        isOffTheJob: false,
        reflection: "",
        files: [
          {
            name: "OneFile documentation.pdf",
            url: "https://example.com/files/onefile-documentation.pdf",
          },
        ],
        activityRefs: ["AS1"],
        criteriaIds: ["1.1b"],
        privacy: "only-me",
      },
    ],
    // The same categories the timesheet groups time by.
    categories: ["Classroom delivery", "Competition", "Learning Activity"],
    activities: activities.map(({ ref, title }) => ({ ref, title })),
    criteria: [
      { id: "1.1b", code: "1.1b", text: "Create proposals!" },
      { id: "1.1c", code: "1.1c", text: "Perform financial processes" },
    ],
  };
}
