export interface SelectOption {
  id: string;
  name: string;
}

/** One saved copy of a form, filled in for one learner. */
export interface FormInstance {
  id: string;
  formId: string;
  formName: string;
  learnerId: string;
  learnerName: string;
  cohortId: string | null;
  instanceName: string;
  /** ISO date and time, "YYYY-MM-DDTHH:mm". */
  createdAt: string;
  modifiedAt: string;
  isSigned: boolean;
}

/** Filters on the Learner Forms page. An empty string means "no filter". */
export interface FormInstanceFilters {
  /** ISO dates, "YYYY-MM-DD", compared with the date the instance was created. */
  dateFrom: string;
  dateTo: string;
  formId: string;
  cohortId: string;
  learnerId: string;
}

export interface FormInstanceFilterOptions {
  forms: SelectOption[];
  cohorts: SelectOption[];
  learners: SelectOption[];
}

export interface FormSignature {
  /** Left out when only the role is known, e.g. "Employer". */
  signerName?: string;
  signerRole: string;
  /** ISO date, "YYYY-MM-DD". Left out until there is a date to show. */
  date?: string;
}
