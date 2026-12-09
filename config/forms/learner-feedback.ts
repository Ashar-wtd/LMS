import type { FormQuestion } from "@/config/forms/exit-review";

export const LEARNER_FEEDBACK_FORM_NAME =
  "Learner feedback from teach sessions";

/** Questions in the "Training Feedback" section, in display order. */
export const LEARNER_FEEDBACK_QUESTIONS: FormQuestion[] = [
  { id: "trainer-name", label: "Trainers Name" },
  {
    id: "key-point",
    label: "What would you say was the key point you learned today?",
  },
  {
    id: "use-of-skills",
    label:
      "How would you use the skills you are learning in work? and what impact would this have?",
  },
  {
    id: "more-information",
    label: "What would you like more information on?",
  },
  {
    id: "journal-completed",
    label: "Have you completed your learning journal?",
    kind: "yes-no",
  },
  { id: "journal-not-completed-reason", label: "If you selected no why not?" },
  {
    id: "improvement",
    label:
      "If you could improve just one thing in the training/lesson – what would it be, and what difference would it make?",
  },
];
