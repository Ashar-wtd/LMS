import { redirect } from "next/navigation";
import { IQA_PORTAL_LINKS } from "@/config/iqa-nav";

export default function IqaIndexPage() {
  redirect(IQA_PORTAL_LINKS.home);
}
