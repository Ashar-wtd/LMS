import { LearnerProfileRow } from "@/components/trainer/portfolio/learner-profile-row";
import { optionRowClass, OptionsPanel } from "@/components/ui/options-panel";
import type { PortfolioLink } from "@/config/learner-portfolio";
import type { LearnerProfile } from "@/types/learner-portfolio";

interface InformationOptionsProps {
  learnerName: string;
  /** Shown by a first row that opens the profile pop-up. Leave out to have no such row. */
  profile?: LearnerProfile;
  links: PortfolioLink[];
}

/** "Information & Options" panel: the learner's profile, and links to the other parts of the portfolio. */
export function InformationOptions({
  learnerName,
  profile,
  links,
}: InformationOptionsProps) {
  return (
    <OptionsPanel
      title="Information & Options"
      links={links}
      firstRow={
        profile && (
          <LearnerProfileRow
            learnerName={learnerName}
            profile={profile}
            className={optionRowClass}
          />
        )
      }
    />
  );
}
