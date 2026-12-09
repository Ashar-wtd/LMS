import { FilledField, filledControlClass } from "@/components/ui/filled-field";
import type { FormQuestion } from "@/config/forms/exit-review";
import { cn } from "@/lib/cn";

const ANSWERS = ["Yes", "No"];

interface QuestionGridProps {
  questions: FormQuestion[];
}

/**
 * A form's questions in two columns, each in a grey box with room to answer.
 * With an odd number of questions, the last one spans both columns.
 */
export function QuestionGrid({ questions }: QuestionGridProps) {
  const lastIndex = questions.length - 1;
  const hasOddCount = questions.length % 2 === 1;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {questions.map((question, index) => {
        const className = cn(
          hasOddCount && index === lastIndex && "md:col-span-2",
        );

        if (question.kind === "yes-no") {
          return (
            <fieldset
              key={question.id}
              className={cn(
                "rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2.5",
                className,
              )}
            >
              <legend className="sr-only">{question.label}</legend>
              <p aria-hidden="true" className="text-xs text-neutral-800">
                {question.label}
              </p>
              <div className="mt-1.5 flex gap-4">
                {ANSWERS.map((answer) => (
                  <label
                    key={answer}
                    className="flex items-center gap-2 text-sm text-neutral-900"
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={answer}
                      className="size-4 accent-neutral-900"
                    />
                    {answer}
                  </label>
                ))}
              </div>
            </fieldset>
          );
        }

        return (
          <FilledField
            key={question.id}
            label={question.label}
            className={className}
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
        );
      })}
    </div>
  );
}
