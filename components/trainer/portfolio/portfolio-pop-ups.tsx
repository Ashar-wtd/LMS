import { LearningActivitiesDialog } from "@/components/trainer/portfolio/learning-activities-dialog";
import { PlanListDialog } from "@/components/trainer/portfolio/plan-list-dialog";
import { ReviewRecordsDialog } from "@/components/trainer/portfolio/review-records-dialog";
import { UnitSummariesDialog } from "@/components/trainer/portfolio/unit-summaries-dialog";
import { WitnessesDialog } from "@/components/trainer/portfolio/witnesses-dialog";
import {
  getCancelledActivities,
  getLearningActivities,
  getUnlockOptions,
} from "@/lib/mock/learning-activities";
import { getSignedReviews } from "@/lib/mock/progress-reviews";
import { getUnitSummaries } from "@/lib/mock/unit-summaries";
import { getLearnerPlans } from "@/lib/mock/visits";
import { getWitnesses } from "@/lib/mock/witnesses";

interface PortfolioPopUpsProps {
  learnerId: string;
}

/**
 * The lists under "Information & Options". Each one is a pop-up that shows
 * itself when the address asks for it.
 * TODO: with a real API, load each list only when its pop-up is opened.
 */
export async function PortfolioPopUps({ learnerId }: PortfolioPopUpsProps) {
  const [
    plans,
    unlock,
    unitGroups,
    activityList,
    signedReviews,
    cancelledActivities,
    witnesses,
  ] = await Promise.all([
    getLearnerPlans(learnerId),
    getUnlockOptions(learnerId),
    getUnitSummaries(learnerId),
    getLearningActivities(learnerId),
    getSignedReviews(learnerId),
    getCancelledActivities(learnerId),
    getWitnesses(learnerId),
  ]);

  return (
    <>
      <PlanListDialog learnerId={learnerId} plans={plans} unlock={unlock} />
      <UnitSummariesDialog learnerId={learnerId} groups={unitGroups} />
      <LearningActivitiesDialog
        learnerId={learnerId}
        panel="learningActivities"
        title="Learning Activities"
        emptyText="This learner has no learning activities yet."
        list={activityList}
      />
      <ReviewRecordsDialog learnerId={learnerId} records={signedReviews} />
      <LearningActivitiesDialog
        learnerId={learnerId}
        panel="cancellations"
        title="Cancellations"
        emptyText="This learner has no cancelled learning activities."
        list={cancelledActivities}
      />
      <WitnessesDialog learnerId={learnerId} witnesses={witnesses} />
    </>
  );
}
