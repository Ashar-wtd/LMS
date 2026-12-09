import { OWN_FORMS, type OwnFormId } from "@/config/forms";
import type {
  FormInstance,
  FormInstanceFilterOptions,
  FormInstanceFilters,
  FormSignature,
} from "@/types/learner-forms";
import type { PlanSignatory } from "@/types/visits";

/** Sample rows copied from the design. */
const SAMPLE_INSTANCES: FormInstance[] = ["1", "2", "3", "4"].map((id) => ({
  id,
  formId: "learner-feedback",
  formName: "Learner feedback from teach sessions",
  learnerId: "john-doe",
  learnerName: "John Doe",
  cohortId: null,
  instanceName: "John doe - Exit review and Programme Evaluation - 11/02/2025",
  createdAt: "2025-02-07T08:15",
  modifiedAt: "2025-02-08T18:15",
  isSigned: false,
}));

/** TODO: replace with a call to the forms API, passing the filters through. */
export async function getFormInstances(
  filters: FormInstanceFilters,
): Promise<FormInstance[]> {
  return SAMPLE_INSTANCES.filter((instance) => {
    const createdOn = instance.createdAt.slice(0, 10);

    // ISO dates sort alphabetically, so plain comparison works.
    if (filters.dateFrom && createdOn < filters.dateFrom) return false;
    if (filters.dateTo && createdOn > filters.dateTo) return false;
    if (filters.formId && instance.formId !== filters.formId) return false;
    if (filters.cohortId && instance.cohortId !== filters.cohortId)
      return false;
    if (filters.learnerId && instance.learnerId !== filters.learnerId) {
      return false;
    }
    return true;
  });
}

/** TODO: load the forms, cohorts and learners this trainer can see. */
export async function getFormInstanceFilterOptions(): Promise<FormInstanceFilterOptions> {
  return {
    forms: [
      { id: "exit-review", name: "Exit review and Programme Evaluation" },
      { id: "learner-feedback", name: "Learner feedback from teach sessions" },
    ],
    cohorts: [],
    learners: [{ id: "john-doe", name: "John Doe" }],
  };
}

/** TODO: load who signs this form instance, and when they signed it. */
export async function getFormSignature(): Promise<FormSignature> {
  return { signerName: "John Doe", signerRole: "Learner", date: "2025-03-03" };
}

/**
 * The signed-in learner's saved copies of one form, inside the date range.
 * Every form gets the same four sample rows, named after the form.
 * TODO: replace with a call to the forms API.
 */
export async function getOwnFormInstances(
  formId: OwnFormId,
  range: Pick<FormInstanceFilters, "dateFrom" | "dateTo">,
): Promise<FormInstance[]> {
  const { name } = OWN_FORMS[formId];
  const createdOn = "2025-02-07";

  // ISO dates sort alphabetically, so plain comparison works.
  if (range.dateFrom && createdOn < range.dateFrom) return [];
  if (range.dateTo && createdOn > range.dateTo) return [];

  return ["1", "2", "3", "4"].map((id) => ({
    id,
    formId,
    formName: name,
    learnerId: "john-doe",
    learnerName: "John Doe",
    cohortId: null,
    instanceName: `John doe - ${name} - 11/02/2025`,
    createdAt: `${createdOn}T08:15`,
    modifiedAt: "2025-02-08T18:15",
    isSigned: false,
  }));
}

/**
 * Who signs a form the learner fills in: the learner, who can tick their own
 * box, then the trainer.
 * TODO: load who has signed the form instance, and when.
 */
export async function getOwnFormSignatories(): Promise<PlanSignatory[]> {
  return [
    {
      id: "learner",
      signerName: "John Doe",
      signerRole: "Learner",
      date: "2025-03-03",
      isSigned: false,
      canSign: true,
    },
    { id: "trainer", signerRole: "Trainer", isSigned: false, canSign: false },
  ];
}
