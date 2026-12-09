import type { Metadata } from "next";
import { ProfileForm } from "@/components/trainer/profile/profile-form";
import { Panel } from "@/components/ui/panel";
import { IQA_EMAIL_PREFERENCES_PATH, IQA_PORTAL_LINKS } from "@/config/iqa-nav";
import { getMyProfile } from "@/lib/mock/profile";

export const metadata: Metadata = {
  title: "My Profile",
};

export default async function IqaProfilePage() {
  const profile = await getMyProfile();
  // Every time zone the server knows, e.g. "Europe/London".
  const timeZones = Intl.supportedValuesOf("timeZone");

  return (
    <Panel title="My Profile" headingLevel="h1">
      <ProfileForm
        profile={profile}
        timeZones={timeZones}
        cancelHref={IQA_PORTAL_LINKS.home}
        emailPreferencesHref={IQA_EMAIL_PREFERENCES_PATH}
      />
    </Panel>
  );
}
