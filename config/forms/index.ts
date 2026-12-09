import { EXIT_REVIEW_FORM_NAME } from "@/config/forms/exit-review";
import { LEARNER_FEEDBACK_FORM_NAME } from "@/config/forms/learner-feedback";

/** The forms a learner fills in from the Forms tab of their dashboard. */
export const OWN_FORMS = {
  "exit-review": { name: EXIT_REVIEW_FORM_NAME },
  "learner-feedback": { name: LEARNER_FEEDBACK_FORM_NAME },
} as const;

export type OwnFormId = keyof typeof OWN_FORMS;

export function isOwnFormId(value: string): value is OwnFormId {
  return value in OWN_FORMS;
}

/** The address a new copy of a form is filled in at, in place of an id. */
export const NEW_INSTANCE_ID = "new";

/** Page of the learner's portal, under the dashboard, that lists a form's copies. */
export function getOwnFormPage(formId: OwnFormId): string {
  return `forms/${formId}`;
}
