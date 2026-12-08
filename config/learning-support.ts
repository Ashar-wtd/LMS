import type {
  ReviewFrequency,
  TutorConfirmation,
} from "@/types/learning-support";

export const REVIEW_FREQUENCY_LABELS: Record<ReviewFrequency, string> = {
  monthly: "Monthly support review",
  "three-monthly": "3 monthly support review",
};

/** The two statements a tutor chooses between in "Tutor Confirmation of the plan". */
export const TUTOR_CONFIRMATIONS: Record<TutorConfirmation, string> = {
  "claim-funding":
    "a) I am satisfied the adjustments made to the learner's programme are required and deemed reasonable in order to address their barriers to learning and that there is a delivery cost in providing these. Without the support above it is thought the learner would be unlikely to achieve or would face significant difficulties achieving or remaining on programme. Learning Support Funding (LSF) to be claimed",
  "no-funding":
    "b) I am satisfied that the planned adjustments would be beneficial to the learner though these will not result in additional costs being incurred and / or the needs affected would not have material impact on ability to successfully engage in learning day to day. LSF Funding will not be claimed.",
};

export const LEARNER_CONFIRMATION =
  "I agree that the adjustments identified are necessary and without which I believe the completion of my apprenticeship would be at risk and that the activities identified are reasonable in order to address my barriers to learning. I agree that this information can be shared with The Prime College and my Employer.";
