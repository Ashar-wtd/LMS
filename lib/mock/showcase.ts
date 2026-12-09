import type { ShowcaseActivity } from "@/types/showcase";

/**
 * The learning activities a learner can download as a showcase. Every learner
 * gets the same sample, copied from the design.
 * TODO: replace with a call to the showcase API for `learnerId`.
 */
export async function getShowcaseActivities(
  learnerId: string,
): Promise<ShowcaseActivity[]> {
  void learnerId;

  const signed = {
    assessmentDate: "2025-01-03",
    method: "Assignment",
    trainerSignedAt: "2025-02-10T19:28",
    learnerSignedAt: "2025-01-03T05:02",
    hasPendingRequest: false,
  };

  return [
    {
      ...signed,
      id: "1",
      ref: "AS1",
      title: "UI UX Design for onefile",
      evidenceSizeMb: 4.41,
    },
    // The design gives both rows the reference AS1. Two activities cannot
    // share one, so this row uses the sample's other activity.
    {
      ...signed,
      id: "2",
      ref: "FSE1",
      title: "UX Design",
      evidenceSizeMb: 0.97,
    },
  ];
}
