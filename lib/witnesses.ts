import { WITNESS_CRITERIA } from "@/config/witnesses";
import type { WitnessDetails } from "@/types/witnesses";

/** Sections of the witness form, in the order "Next" steps through them. */
export const WITNESS_SECTIONS = {
  type: "Expert Witness/ Witness",
  contact: "Expert Witness Name & Contact",
  criteria: "Expert Witness Status/ Criteria",
  documents: "Authenticating Documents",
  declarations: "Declarations",
};

export type WitnessSection = keyof typeof WITNESS_SECTIONS;

export const EMPTY_WITNESS: WitnessDetails = {
  type: "",
  title: "",
  firstName: "",
  lastName: "",
  companyName: "",
  position: "",
  telephone: "",
  address: "",
  postalCode: "",
  email: "",
  relationshipToLearner: "",
  comment: "",
  criteriaIds: [],
  evidenceDescription: "",
};

/** The text boxes of "Name & Contact", in the order the form lays them out. */
export const CONTACT_FIELDS = [
  { key: "firstName", label: "First name", required: true },
  { key: "lastName", label: "Last name", required: true },
  { key: "companyName", label: "Company name", required: true },
  { key: "position", label: "Position", required: true },
  { key: "telephone", label: "Telephone", required: true },
  { key: "address", label: "Address", required: true },
  { key: "postalCode", label: "Postal Code", required: false },
  { key: "email", label: "Email", required: true },
] as const;

/** Something@something.something, which is enough to catch a mistyped address. */
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface WitnessProblem {
  /** The section to open so the problem can be fixed. */
  section: WitnessSection;
  message: string;
}

/** The first thing that stops the witness being saved, or `null` when it is complete. */
export function getWitnessProblem(
  details: WitnessDetails,
): WitnessProblem | null {
  if (!details.type) {
    return {
      section: "type",
      message: "Choose Expert Witness or Witness.",
    };
  }

  const missing = CONTACT_FIELDS.find(
    (field) => field.required && !details[field.key].trim(),
  );
  if (missing) {
    return {
      section: "contact",
      message: `Enter the ${missing.label.toLowerCase()}.`,
    };
  }
  if (!EMAIL_SHAPE.test(details.email.trim())) {
    return { section: "contact", message: "Enter a valid email address." };
  }

  if (!details.relationshipToLearner.trim()) {
    return {
      section: "criteria",
      message: "Enter the relationship to the learner.",
    };
  }
  // Only an expert witness has to meet the criteria.
  if (
    details.type === "expert-witness" &&
    !meetsCriteria(details.criteriaIds)
  ) {
    return {
      section: "criteria",
      message:
        "Tick every criterion marked *. Of “MUST EITHER” and “OR”, one is enough.",
    };
  }
  return null;
}

/** True when every "always" criterion is ticked, and at least one of the "either" pair. */
function meetsCriteria(tickedIds: string[]): boolean {
  const isTicked = ({ id }: { id: string }) => tickedIds.includes(id);
  const always = WITNESS_CRITERIA.filter(({ rule }) => rule === "always");
  const either = WITNESS_CRITERIA.filter(({ rule }) => rule === "either");

  return always.every(isTicked) && either.some(isTicked);
}
