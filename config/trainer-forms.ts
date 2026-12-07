export interface FormCategory {
  label: string;
  href: string;
}

/** Addresses of the pages under "Forms & Templates". */
export const FORM_PATHS = {
  learnerForms: "/trainer/forms/learner-forms",
  learningActivityTemplates: "/trainer/forms/learning-activity-templates",
  planTemplates: "/trainer/forms/plan-of-activity-templates",
  writtenQuestions: "/trainer/forms/written-question-forms",
} as const;

export const TRAINER_FORM_CATEGORIES: FormCategory[] = [
  { label: "Learner Forms", href: FORM_PATHS.learnerForms },
  {
    label: "Learning Activity Templates",
    href: FORM_PATHS.learningActivityTemplates,
  },
  {
    label: "Plan Of Activity/action Templates",
    href: FORM_PATHS.planTemplates,
  },
  { label: "Written Question Forms", href: FORM_PATHS.writtenQuestions },
];

/** Address of the page for one learning activity template. */
export function getActivityTemplatePath(id: string, page = ""): string {
  const base = `${FORM_PATHS.learningActivityTemplates}/${encodeURIComponent(id)}`;
  return page ? `${base}/${page}` : base;
}

/** Address of the page for one plan template. */
export function getPlanTemplatePath(id: string, page = ""): string {
  const base = `${FORM_PATHS.planTemplates}/${encodeURIComponent(id)}`;
  return page ? `${base}/${page}` : base;
}
