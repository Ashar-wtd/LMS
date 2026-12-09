import type { Metadata } from "next";
import { SupportedFileTypesView } from "@/components/trainer/evidence/supported-file-types-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Supported file format",
};

export default function LearnerSupportedFileTypesPage() {
  return <SupportedFileTypesView learnerId={OWN_PORTFOLIO_ID} />;
}
