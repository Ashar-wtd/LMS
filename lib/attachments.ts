/** File types accepted as profile attachments, as the upload box states. */
export const ATTACHMENT_TYPES = ["image/jpeg", "image/png", "application/pdf"];
export const ATTACHMENT_TYPES_LABEL = "JPG, PNG or PDF";

export const MAX_ATTACHMENT_MB = 10;
const MAX_ATTACHMENT_BYTES = MAX_ATTACHMENT_MB * 1024 * 1024;

/** Why a file cannot be attached, or `null` when it is fine. */
export function getAttachmentError(file: File): string | null {
  if (!ATTACHMENT_TYPES.includes(file.type)) {
    return `${file.name} is not a ${ATTACHMENT_TYPES_LABEL} file.`;
  }
  if (file.size > MAX_ATTACHMENT_BYTES) {
    return `${file.name} is larger than ${MAX_ATTACHMENT_MB}MB.`;
  }
  return null;
}
