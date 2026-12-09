import type { Metadata } from "next";
import { ProfileForm } from "@/components/trainer/profile/profile-form";
import { Panel } from "@/components/ui/panel";
import {
  LEARNER_EMAIL_PREFERENCES_PATH,
  LEARNER_PORTAL_LINKS,
} from "@/config/learner-nav";
import { getMyEqualityDetails, getMyLearnerProfile } from "@/lib/mock/profile";

export const metadata: Metadata = {
  title: "My Profile",
};

export default async function LearnerProfilePage() {
  const [profile, equality] = await Promise.all([
    getMyLearnerProfile(),
    getMyEqualityDetails(),
  ]);
  // Every time zone the server knows, e.g. "Europe/London".
  const timeZones = Intl.supportedValuesOf("timeZone");

  return (
    <Panel title="My Profile" headingLevel="h1">
      <ProfileForm
        profile={profile}
        timeZones={timeZones}
        cancelHref={LEARNER_PORTAL_LINKS.home}
        emailPreferencesHref={LEARNER_EMAIL_PREFERENCES_PATH}
        submitLabel="Send"
        equality={equality}
      />
    </Panel>
  );
}
