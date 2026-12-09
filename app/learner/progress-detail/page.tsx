import type { Metadata } from "next";
import { ProgressOverviewView } from "@/components/trainer/progress/progress-overview-view";
import { OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";

export const metadata: Metadata = {
  title: "Progress",
};

export default function LearnerProgressDetailPage() {
  return <ProgressOverviewView learnerId={OWN_PORTFOLIO_ID} />;
}
