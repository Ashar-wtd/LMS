export interface FormQuestion {
  /** Used as the field name when the form is submitted. */
  id: string;
  label: string;
  /** How it is answered. Left out for a box of free text. */
  kind?: "text" | "yes-no";
}

export const EXIT_REVIEW_FORM_NAME = "Exit review and Programme Evaluation";

/** Questions in the "Programme Evaluation" section, in display order. */
export const EXIT_REVIEW_QUESTIONS: FormQuestion[] = [
  {
    id: "skills-acquired",
    label:
      "Can you describe any specific skills or knowledge you've acquired during your apprenticeship that you didn't have before?",
  },
  {
    id: "field-understanding",
    label:
      "How has your apprenticeship contributed to your understanding of your chosen field or industry?",
  },
  {
    id: "career-goals",
    label:
      "In what ways has your apprenticeship experience influenced your career goals or aspirations?",
  },
  {
    id: "confidence-growth",
    label:
      "How has your confidence grown in your ability to perform tasks related to your apprenticeship since you started?",
  },
  {
    // The design repeats the previous question here.
    id: "confidence-growth-2",
    label:
      "How has your confidence grown in your ability to perform tasks related to your apprenticeship since you started?",
  },
  {
    id: "mentor-interaction",
    label:
      "How has your interaction with mentors, supervisors, or colleagues during your apprenticeship impacted your learning and professional development?",
  },
  {
    id: "challenges-overcome",
    label:
      "Can you identify any challenges you've overcome during your apprenticeship and how they've contributed to your growth?",
  },
  {
    id: "new-perspectives",
    label:
      "Have you developed any new perspectives or insights into your chosen field or industry as a result of your apprenticeship experience?",
  },
  {
    id: "most-significant-impact",
    label:
      "Looking back on your time as an apprentice, what do you believe has been the most significant impact of this experience on your personal and professional development?",
  },
  {
    id: "further-education",
    label:
      "Have you considered any further education or training opportunities to enhance your skills and qualifications? If yes, what areas are you interested in pursuing?",
  },
  {
    id: "staying-informed",
    label:
      "How do you plan to stay informed about relevant industry trends, opportunities, and resources to support your ongoing growth and development?",
  },
];
