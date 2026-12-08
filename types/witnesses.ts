import type { PlanSignatory } from "@/types/visits";

/** Types for a learner's expert witnesses and witnesses. */

export type WitnessType = "expert-witness" | "witness";

/** One row of the Expert/ Witnesses list. */
export interface WitnessSummary {
  id: string;
  name: string;
  company: string;
  relationshipToLearner: string;
  type: WitnessType;
  /** Role of whoever has to act next, e.g. "Trainer". `null` when nobody has to. */
  actionRequiredBy: string | null;
}

/** Everything typed into the witness form. `type` is "" until one is chosen. */
export interface WitnessDetails {
  type: WitnessType | "";
  title: string;
  firstName: string;
  lastName: string;
  companyName: string;
  position: string;
  telephone: string;
  address: string;
  postalCode: string;
  email: string;
  relationshipToLearner: string;
  comment: string;
  /** Ids of the criteria that are ticked. See `WITNESS_CRITERIA`. */
  criteriaIds: string[];
  /** "Authenticating Documents": what the attached evidence is. */
  evidenceDescription: string;
}

/** A document already saved with a witness. */
export interface WitnessDocument {
  name: string;
  url: string;
}

/** A saved witness, as shown when its name is opened from the list. */
export interface Witness {
  id: string;
  details: WitnessDetails;
  documents: WitnessDocument[];
  signatories: PlanSignatory[];
}

/** Details of the download of a learner's portfolio. */
export interface PortfolioDownloadInfo {
  /** Approximate size of the portfolio once unzipped. */
  sizeMegabytes: number;
  dailyRequestLimit: number;
  /** True while a requested download is waiting in the queue. */
  hasPendingRequest: boolean;
}
