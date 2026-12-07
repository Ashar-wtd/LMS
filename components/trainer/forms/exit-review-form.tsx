import Link from "next/link";
import { FilledField, filledControlClass } from "@/components/ui/filled-field";
import { Panel } from "@/components/ui/panel";
import { SignatureField } from "@/components/ui/signature-field";
import { EXIT_REVIEW_QUESTIONS } from "@/config/forms/exit-review";
import { cn } from "@/lib/cn";
import type { FormSignature } from "@/types/learner-forms";

interface ExitReviewFormProps {
  signature: FormSignature;
  /** Where "Cancel" goes. */
  cancelHref: string;
}

export function ExitReviewForm({ signature, cancelHref }: ExitReviewFormProps) {
  const lastIndex = EXIT_REVIEW_QUESTIONS.length - 1;
  const hasOddCount = EXIT_REVIEW_QUESTIONS.length % 2 === 1;

  return (
    // TODO: add an `action` (a Server Action or API call) and a save button.
    <form className="space-y-5">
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
        <div className="grid gap-4 md:grid-cols-2">
          {EXIT_REVIEW_QUESTIONS.map((question, index) => (
            <FilledField
              key={question.id}
              label={question.label}
              // A last question without a partner spans both columns.
              className={cn(
                hasOddCount && index === lastIndex && "md:col-span-2",
              )}
            >
              <textarea
                name={question.id}
                rows={1}
                placeholder="Text"
                // Grows with the text in browsers that support field-sizing.
                className={cn(
                  filledControlClass,
                  "resize-y [field-sizing:content]",
                )}
              />
            </FilledField>
          ))}
        </div>
      </Panel>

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
