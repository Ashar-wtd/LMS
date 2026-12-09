import type { Metadata } from "next";
import { ResourceBrowser } from "@/components/learner/resources/resource-browser";
import { getCentreResources } from "@/lib/mock/resources";

export const metadata: Metadata = {
  title: "Resources",
};

export default async function LearnerResourcesPage() {
  return <ResourceBrowser root={await getCentreResources()} />;
}
