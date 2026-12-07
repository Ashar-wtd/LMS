import { getLearnerPath } from "@/config/learner-portfolio";
import type { EvidenceFolder, EvidenceItem } from "@/types/evidence";

interface LearnerEvidence {
  folders: EvidenceFolder[];
  items: EvidenceItem[];
}

/**
 * Sample folders and files copied from the design. Every learner gets the same ones.
 * TODO: replace with a call to the evidence API for `learnerId`.
 */
export async function getLearnerEvidence(
  learnerId: string,
): Promise<LearnerEvidence> {
  const usage = (code: string) => ({
    code,
    href: getLearnerPath(
      learnerId,
      `learning-activities/${code.toLowerCase()}`,
    ),
  });

  const sample = {
    title: "Approved-courses-May-2021",
    folderId: "sheba-xyz",
    typeLabel: "Png",
    sizeBytes: 312 * 1024,
    uploadedAt: "2025-01-03T05:01",
    url: "https://example.com/files/approved-courses-may-2021.png",
  };

  return {
    folders: [
      { id: "abc-radio", name: "Abc Radio" },
      { id: "sheba-xyz", name: "Sheba XYZ" },
      { id: "my-folder", name: "My Folder" },
    ],
    items: [
      { ...sample, id: "1", usedIn: [usage("AS1"), usage("AS2")] },
      { ...sample, id: "2", usedIn: [usage("PRJ1")] },
      { ...sample, id: "3", usedIn: [usage("PRJ1")] },
    ],
  };
}
