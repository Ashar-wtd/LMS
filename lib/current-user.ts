import type { PortalUser } from "@/types/navigation";

/**
 * Placeholder user from the design.
 * TODO: replace with the signed-in user from your auth/session layer.
 */
export async function getCurrentUser(): Promise<PortalUser> {
  return { name: "Joe Arther", role: "Trainer" };
}
