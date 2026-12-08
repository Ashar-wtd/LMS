import type { WitnessType } from "@/types/witnesses";

export const WITNESS_TYPE_LABELS: Record<WitnessType, string> = {
  "expert-witness": "Expert Witness",
  witness: "Witness",
};

export const WITNESS_TITLES = ["Mr", "Mrs", "Miss", "Ms", "Dr"];

export interface WitnessCriterion {
  id: string;
  heading: string;
  text: string;
  /**
   * "always" must be ticked. Of the two marked "either", one is enough.
   */
  rule: "always" | "either";
}

/** What an expert witness has to meet, in the order the form lists them. */
export const WITNESS_CRITERIA: WitnessCriterion[] = [
  {
    id: "knowledge",
    heading: "The expert witness MUST",
    text: "Have a working knowledge of National Occupational Standards for the units which they will be providing a testimony for",
    rule: "always",
  },
  {
    id: "expertise",
    heading: "AND",
    text: "Have current expertise and occupational competence i.e. within the last two years either as a practitioner or manager",
    rule: "always",
  },
  {
    id: "qualification",
    heading: "AND the expert witness MUST EITHER",
    text: "Have either a qualification in learning activity of workplace performance eg D32/33, A1/A2 or L20",
    rule: "either",
  },
  {
    id: "work-role",
    heading: "OR",
    text: "Have a professional work role which involves evaluating the everyday practice of staff working in this sector",
    rule: "either",
  },
  {
    id: "inducted",
    heading: "AND the expert witness MUST",
    text: "Have been inducted by the centre so they are familiar with the standards for which they will provide a testimony and understand the centre's recording requirements",
    rule: "always",
  },
];

/** Shown under "Action Required By" when nobody has anything left to do. */
export const NO_ACTION_LABEL = "No action required";
