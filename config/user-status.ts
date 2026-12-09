/** How the signed-in user can show themselves to others. */
export type UserStatus = "online" | "available" | "busy" | "out-of-office";

/** The choices in "Set a Status", in display order. */
export const USER_STATUS_OPTIONS: { value: UserStatus; label: string }[] = [
  { value: "online", label: "Online" },
  { value: "available", label: "Available" },
  { value: "busy", label: "Busy" },
  { value: "out-of-office", label: "Out of office" },
];
