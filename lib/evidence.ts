import type { EvidenceDateRange, EvidenceItem } from "@/types/evidence";

const TYPE_LABELS: Record<string, string> = {
  "image/jpeg": "Jpg",
  "image/png": "Png",
  "application/pdf": "Pdf",
};

/** Short type name for the table: "image/png" becomes "Png". */
export function getFileTypeLabel(mimeType: string): string {
  return TYPE_LABELS[mimeType] ?? "File";
}

/** File size for display: 319488 becomes "312KB", larger files use MB. */
export function formatFileSize(bytes: number): string {
  const kilobytes = bytes / 1024;
  if (kilobytes < 1024) return `${Math.max(1, Math.round(kilobytes))}KB`;

  return `${(kilobytes / 1024).toFixed(1)}MB`;
}

/** Items in the chosen folder ("" means all folders) and inside the date range. */
export function filterEvidence(
  items: EvidenceItem[],
  folderId: string,
  range: EvidenceDateRange,
): EvidenceItem[] {
  return items.filter((item) => {
    const uploadedOn = item.uploadedAt.slice(0, 10);

    if (folderId && item.folderId !== folderId) return false;
    // ISO dates sort alphabetically, so plain comparison works.
    if (range.dateFrom && uploadedOn < range.dateFrom) return false;
    if (range.dateTo && uploadedOn > range.dateTo) return false;
    return true;
  });
}

/**
 * A web address typed by the user, tidied up, or `null` when it is not a usable
 * http or https address.
 */
export function parseWebAddress(input: string): string | null {
  try {
    const url = new URL(input.trim());
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}
