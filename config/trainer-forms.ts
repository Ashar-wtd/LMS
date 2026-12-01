export interface FormCategory {
  label: string;
  href: string;
}

// TODO: point these at the real form and template pages.
export const TRAINER_FORM_CATEGORIES: FormCategory[] = [
  { label: "Learner Forms", href: "/trainer/forms/learner-forms" },
  {
    label: "Learning Activity Templates",
    href: "/trainer/forms/learning-activity-templates",
  },
  {
    label: "Plan Of Activity/action Templates",
    href: "/trainer/forms/plan-of-activity-templates",
  },
  {
    label: "Written Question Forms",
    href: "/trainer/forms/written-question-forms",
  },
];
