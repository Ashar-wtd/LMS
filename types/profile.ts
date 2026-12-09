export interface ProfileAttachment {
  id: string;
  name: string;
  /** Address the file can be opened or downloaded from. */
  url: string;
}

/** The signed-in user's profile as shown on "My Profile". Empty strings mean "not set". */
export interface UserProfile {
  name: string;
  avatarUrl?: string;
  /** ISO date and time, "YYYY-MM-DDTHH:mm". */
  lastUpdatedAt: string;
  pronouns: string;
  landlinePhone: string;
  mobilePhone: string;
  skypeName: string;
  websiteUrl: string;
  workplaceName: string;
  workplaceAddress: string;
  /** IANA time zone name such as "Europe/London". */
  timeZone: string;
  homeAddress: string;
  attachments: ProfileAttachment[];
}

/** Result of submitting the profile form, shown under the buttons. */
export interface SaveProfileState {
  status: "idle" | "saved" | "error";
  message: string;
}

/**
 * What a learner has recorded under "Equality, LLDD and Health". Each value
 * is one of the choices offered for it, or "" for "Unknown".
 */
export interface EqualityDetails {
  ethnicity: string;
  sex: string;
  /** Whether the learner considers they have a learning difficulty or health problem. */
  llddStatus: string;
  primaryCondition: string;
}

/** The learner's answers, with the choices offered for each dropdown. */
export interface EqualitySection {
  values: EqualityDetails;
  options: Record<keyof EqualityDetails, string[]>;
}
