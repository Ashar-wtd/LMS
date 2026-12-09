import { isOwnPortfolio } from "@/config/learner-portfolio";
import type { PlanSignatory } from "@/types/visits";
import type {
  PortfolioDownloadInfo,
  Witness,
  WitnessSummary,
} from "@/types/witnesses";

/**
 * Sample data copied from the design.
 * TODO: replace each function with a call to the API.
 */

/** The four signature boxes of a witness, with the two that are ticked. */
function getSignatories(
  learnerId: string,
  signedIds: string[],
): PlanSignatory[] {
  const signatory = (
    id: string,
    signerRole: string,
    rest: Partial<PlanSignatory> = {},
  ): PlanSignatory => ({
    id,
    signerRole,
    isSigned: signedIds.includes(id),
    canSign: false,
    ...rest,
  });

  // Whoever is signed in can tick their own box: the learner in the
  // learner's portal, the trainer in the trainer's.
  const isLearner = isOwnPortfolio(learnerId);

  return [
    signatory(`learner-${learnerId}`, "Learner", {
      signerName: "John Doe",
      date: "2025-03-03",
      isSigned: signedIds.includes("learner"),
      canSign: isLearner,
    }),
    signatory("trainer", "Trainer", { canSign: !isLearner }),
    signatory("iqa", "Internal Quality Assurer"),
    signatory("eqa", "External Quality Assurer"),
  ];
}

/**
 * A learner's witnesses. Every learner id returns the same five sample rows.
 * The first one is finished, so nobody has to act on it.
 */
export async function getWitnesses(
  learnerId: string,
): Promise<WitnessSummary[]> {
  // The sample is the same for every learner, so `learnerId` is not used yet.
  void learnerId;

  return ["1", "2", "3", "4", "5"].map((id) => ({
    id,
    name: "Rakker Joe",
    company: "Prime Collage",
    relationshipToLearner: "Trainer",
    type: "expert-witness",
    actionRequiredBy: id === "1" ? null : "Trainer",
  }));
}

/**
 * One saved witness. Every id returns the same sample.
 * TODO: return `null` when the learner has no witness with that id.
 */
export async function getWitness(
  learnerId: string,
  witnessId: string,
): Promise<Witness | null> {
  return {
    id: witnessId,
    details: {
      type: "expert-witness",
      title: "Mr",
      firstName: "Rakker",
      lastName: "Joe",
      companyName: "Prime Collage",
      position: "Design Lead",
      telephone: "7096786677",
      address: "242 Pennywell avenue",
      postalCode: "A1C 2K9",
      email: "rakker@nmun.ca",
      relationshipToLearner: "Trainer",
      comment: "Good luck",
      criteriaIds: [
        "knowledge",
        "expertise",
        "qualification",
        "work-role",
        "inducted",
      ],
      evidenceDescription: "Here is a brief description of evidence",
    },
    documents: [{ name: "Documentation.pdf", url: "#" }],
    signatories: getSignatories(learnerId, ["learner", "trainer"]),
  };
}

/** The signature boxes of a witness that is being created. */
export async function getNewWitnessSignatories(
  learnerId: string,
): Promise<PlanSignatory[]> {
  return getSignatories(learnerId, []);
}

export async function getPortfolioDownloadInfo(
  learnerId: string,
): Promise<PortfolioDownloadInfo> {
  return {
    sizeMegabytes: learnerId ? 5 : 0,
    dailyRequestLimit: 25,
    hasPendingRequest: false,
  };
}
