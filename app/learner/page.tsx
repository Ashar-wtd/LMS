import { redirect } from "next/navigation";
import { LEARNER_PORTAL_LINKS } from "@/config/learner-nav";

export default function LearnerIndexPage() {
  redirect(LEARNER_PORTAL_LINKS.home);
}
