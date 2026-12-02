import type { UserProfile } from "@/types/profile";

/**
 * Sample profile copied from the design.
 * TODO: replace with the signed-in user's profile from the API.
 */
export async function getMyProfile(): Promise<UserProfile> {
  return {
    name: "Joe Arther",
    lastUpdatedAt: "2024-12-19T01:59",
    pronouns: "",
    landlinePhone: "",
    mobilePhone: "",
    skypeName: "",
    websiteUrl: "",
    workplaceName: "",
    workplaceAddress: "",
    timeZone: "",
    homeAddress: "",
    attachments: [{ id: "1", name: "Resume.pdf", url: "#" }],
  };
}
