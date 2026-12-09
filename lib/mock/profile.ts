import type { EqualitySection, UserProfile } from "@/types/profile";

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

/**
 * The signed-in learner's profile, copied from the design.
 * TODO: replace with the learner's profile from the API.
 */
export async function getMyLearnerProfile(): Promise<UserProfile> {
  return { ...(await getMyProfile()), name: "John Doe" };
}

/**
 * The learner's "Equality, LLDD and Health" answers and the choices offered.
 * TODO: load both from the API. The answers are the ones the design shows,
 * and the lists of choices are short samples: replace them with the full
 * lists your funding returns use.
 */
export async function getMyEqualityDetails(): Promise<EqualitySection> {
  const hasDifficulty =
    "Learner considers himself or herself to have a learning difficulty and/or health problem.";

  return {
    values: {
      ethnicity: "",
      sex: "",
      llddStatus: hasDifficulty,
      primaryCondition: "Dyslexia",
    },
    options: {
      ethnicity: [
        "English / Welsh / Scottish / Northern Irish / British",
        "Irish",
        "Any other White background",
        "White and Black Caribbean",
        "White and Asian",
        "Indian",
        "Pakistani",
        "Bangladeshi",
        "Chinese",
        "African",
        "Caribbean",
        "Arab",
        "Any other ethnic group",
      ],
      sex: ["Female", "Male"],
      llddStatus: [
        hasDifficulty,
        "Learner does not consider himself or herself to have a learning difficulty and/or health problem.",
        "No information provided by the learner.",
      ],
      primaryCondition: [
        "Dyslexia",
        "Dyscalculia",
        "Autism spectrum disorder",
        "Hearing impairment",
        "Visual impairment",
        "Mental health difficulty",
        "Other medical condition",
      ],
    },
  };
}
