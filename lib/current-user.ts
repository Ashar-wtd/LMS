import type { PortalUser } from "@/types/navigation";

/**
 * Placeholder user from the design.
 * TODO: replace with the signed-in user from your auth/session layer.
 */
export async function getCurrentUser(): Promise<PortalUser> {
  return { name: "Joe Arther", role: "Trainer" };
}

/**
 * Placeholder learner from the design, for the learner's own portal.
 * TODO: replace with the signed-in learner from your auth/session layer.
 */
export async function getCurrentLearner(): Promise<PortalUser> {
  return { name: "John Doe", role: "Learner" };
}
