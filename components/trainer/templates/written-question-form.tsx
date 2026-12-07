"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { Plus, X } from "lucide-react";
import {
  primaryButtonClass,
  secondaryButtonClass,
  smallButtonClass,
} from "@/components/ui/button-styles";
import { InlineSelect } from "@/components/ui/inline-select";
import { NO_LOCK_LABEL } from "@/config/learning-methods";
import { FORM_PATHS } from "@/config/trainer-forms";
import type { NamedOption } from "@/types/templates";

const inputClass =
  "mt-2 block w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-neutral-900";

interface Question {
  id: string;
  text: string;
}

interface WrittenQuestionFormProps {
  learningAims: NamedOption[];
  frameworks: NamedOption[];
}

function toOptions(items: NamedOption[]) {
  return [
    { value: "", label: NO_LOCK_LABEL },
    ...items.map(({ id, name }) => ({ value: id, label: name })),
  ];
}

/**
 * Form for a new written questions learning activity.
 * TODO: nothing is saved yet. `handleSubmit` is where it should go to the API.
 */
export function WrittenQuestionForm({
  learningAims,
  frameworks,
}: WrittenQuestionFormProps) {
  const nameId = useId();
  const commentsId = useId();
  const [name, setName] = useState("");
  const [showNameError, setShowNameError] = useState(false);
  const [lockedAimId, setLockedAimId] = useState("");
  const [lockedFrameworkId, setLockedFrameworkId] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      setShowNameError(true);
      setMessage("");
      return;
    }
    setMessage(
      "The learning activity was not saved. Saving is not connected to a server yet.",
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label
          htmlFor={nameId}
          className="text-xs font-semibold text-neutral-900"
        >
          Learning Activity name:{" "}
          <span className="font-normal text-red-600">* Required!</span>
        </label>
        <input
          id={nameId}
          name="name"
          type="text"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setShowNameError(false);
          }}
          aria-required="true"
          aria-invalid={showNameError}
          className={inputClass}
        />
        {showNameError && (
          <p role="alert" className="mt-1.5 text-xs text-red-600">
            Enter a name for the learning activity.
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={commentsId}
          className="text-xs font-semibold text-neutral-900"
        >
          Comments
        </label>
        <textarea
          id={commentsId}
          name="comments"
          rows={2}
          className={inputClass}
        />
      </div>

      <div>
        <p className="text-xs text-neutral-900">
          Optional: lock down availability to learners
        </p>
        <div className="mt-2 grid gap-4 md:grid-cols-2">
          <InlineSelect
            stacked
            label="Lock down to a single learning aim"
            value={lockedAimId}
            onChange={setLockedAimId}
            options={toOptions(learningAims)}
          />
          <InlineSelect
            stacked
            label="Lock down to a framework (multiple learning aims):"
            value={lockedFrameworkId}
            onChange={setLockedFrameworkId}
            options={toOptions(frameworks)}
          />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-neutral-900">Question</p>
        <ol className="mt-2 space-y-2">
          {questions.map((question, index) => (
            <li key={question.id} className="flex items-start gap-2">
              <span className="mt-2 w-5 text-xs text-neutral-500">
                {index + 1}.
              </span>
              <textarea
                name="questions"
                rows={2}
                aria-label={`Question ${index + 1}`}
                value={question.text}
                onChange={(event) =>
                  setQuestions((current) =>
                    current.map((other) =>
                      other.id === question.id
                        ? { ...other, text: event.target.value }
                        : other,
                    ),
                  )
                }
                className={`${inputClass} mt-0 flex-1`}
              />
              <button
                type="button"
                onClick={() =>
                  setQuestions((current) =>
                    current.filter((other) => other.id !== question.id),
                  )
                }
                aria-label={`Remove question ${index + 1}`}
                className="mt-1.5 rounded p-1 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={() =>
            setQuestions((current) => [
              ...current,
              { id: crypto.randomUUID(), text: "" },
            ])
          }
          className={`${smallButtonClass} mt-2`}
        >
          Create new question
          <Plus className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex justify-center gap-3">
        <button type="submit" className={primaryButtonClass}>
          Save
        </button>
        <Link
          href={FORM_PATHS.writtenQuestions}
          className={secondaryButtonClass}
        >
          Cancel
        </Link>
      </div>
      <p role="status" className="text-center text-xs text-red-600">
        {message}
      </p>
    </form>
  );
}
