export interface EvidenceFolder {
  id: string;
  name: string;
}

/** A learning activity that uses a piece of evidence, shown as a code such as "AS1". */
export interface EvidenceUsage {
  code: string;
  href: string;
}

/** An uploaded file, or a web link, kept as evidence for a learner. */
export interface EvidenceItem {
  id: string;
  title: string;
  /** `null` when the item is not in a folder. */
  folderId: string | null;
  /** Short type shown in the table, such as "Png", "Pdf" or "Link". */
  typeLabel: string;
  /** `null` for web links, which have no size. */
  sizeBytes: number | null;
  /** ISO date and time, "YYYY-MM-DDTHH:mm". */
  uploadedAt: string;
  /** Address to share. `null` until an uploaded file has been saved. */
  url: string | null;
  usedIn: EvidenceUsage[];
}

/** Date range for the uploaded files. Empty strings mean "any date". */
export interface EvidenceDateRange {
  dateFrom: string;
  dateTo: string;
}
