import Link from "next/link";
import { QuestionGrid } from "@/components/trainer/forms/question-grid";
import { FilledField, filledControlClass } from "@/components/ui/filled-field";
import { Panel } from "@/components/ui/panel";
import { SignatureField } from "@/components/ui/signature-field";
import { EXIT_REVIEW_QUESTIONS } from "@/config/forms/exit-review";
import type { FormSignature } from "@/types/learner-forms";

/** The two panels of questions of the "Exit review and Programme Evaluation" form. */
export function ExitReviewFields() {
  return (
    <>
      <Panel title="Learner Name and Date">
        <div className="grid gap-4 md:grid-cols-2">
          <FilledField label="Learners Name" required>
            <input
              name="learnerName"
              type="text"
              required
              placeholder="Text"
              className={filledControlClass}
            />
          </FilledField>
          <FilledField label="Start Date:">
            <input
              name="startDate"
              type="date"
              className={filledControlClass}
            />
          </FilledField>
        </div>
      </Panel>

      <Panel title="Programme Evaluation">
        <QuestionGrid questions={EXIT_REVIEW_QUESTIONS} />
      </Panel>
    </>
  );
}

interface ExitReviewFormProps {
  signature: FormSignature;
  /** Where "Cancel" goes. */
  cancelHref: string;
}

/** The form as a trainer opens it from Learner Forms. */
export function ExitReviewForm({ signature, cancelHref }: ExitReviewFormProps) {
  return (
    // TODO: add an `action` (a Server Action or API call) and a save button.
    <form className="space-y-5">
      <ExitReviewFields />

      <Panel title="Signature">
        <SignatureField signature={signature} />
      </Panel>

      <div className="flex justify-center">
        <Link
          href={cancelHref}
          className="inline-flex h-8 items-center rounded-md bg-neutral-900 px-4 text-xs font-medium text-white hover:bg-neutral-700"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
