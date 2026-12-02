import type { Metadata } from "next";
import { ExitReviewForm } from "@/components/trainer/forms/exit-review-form";
import { BackLink } from "@/components/ui/back-link";
import { EXIT_REVIEW_FORM_NAME } from "@/config/forms/exit-review";
import { getFormSignature } from "@/lib/mock/learner-forms";

const LIST_PATH = "/trainer/forms/learner-forms";
const PAGE_TITLE = `Create ${EXIT_REVIEW_FORM_NAME}`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
};

// TODO: use the `instanceId` route parameter to load the saved answers.
export default async function LearnerFormInstancePage() {
  const signature = await getFormSignature();

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <BackLink href={LIST_PATH} label="Back to Learner Forms" />
        <h1 className="text-xl font-bold text-neutral-900">{PAGE_TITLE}</h1>
      </div>

      <ExitReviewForm signature={signature} cancelHref={LIST_PATH} />
    </div>
  );
}
