"use server";

import { getAttachmentError } from "@/lib/attachments";
import type { SaveProfileState } from "@/types/profile";

/**
 * Handles the "My Profile" form.
 * It checks the uploaded files, but it does not store anything yet.
 * TODO: save the fields and files through the API, then return a "saved" state.
 */
export async function saveProfile(
  _previous: SaveProfileState,
  formData: FormData,
): Promise<SaveProfileState> {
  const files = formData
    .getAll("attachments")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);

  const fileError = files.map(getAttachmentError).find(Boolean);
  if (fileError) return { status: "error", message: fileError };

  return {
    status: "error",
    message:
      "Your changes were not saved. Saving is not connected to a server yet.",
  };
}
