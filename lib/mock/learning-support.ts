import type { LearningSupportData } from "@/types/learning-support";

/**
 * A learner's Learning Support Form, as the design shows it before anything
 * is filled in. Every learner id returns the same sample.
 * TODO: replace with a call to the API.
 */
export async function getLearningSupportForm(
  learnerId: string,
): Promise<LearningSupportData> {
  return {
    form: {
      reviewFrequency: learnerId ? "three-monthly" : null,
      planChanges: "",
      entries: [],
      reasonForStopping: "",
      tutorConfirmation: null,
      isConfirmedByLearner: false,
    },
    learningAimStatuses: [
      "Continuing",
      "Achieved",
      "Withdrawn",
      "Break in learning",
    ],
    newEntryDate: "2025-06-01",
  };
}
