"use client";

import Link from "next/link";
import {
  startTransition,
  useActionState,
  useState,
  type FormEvent,
} from "react";
import { ChevronsUpDown, SquareCheck } from "lucide-react";
import { AttachmentsField } from "@/components/trainer/profile/attachments-field";
import { AvatarPicker } from "@/components/trainer/profile/avatar-picker";
import { FilledField, filledControlClass } from "@/components/ui/filled-field";
import { saveProfile } from "@/lib/actions/profile";
import { cn } from "@/lib/cn";
import { formatDateTime } from "@/lib/format";
import type {
  EqualityDetails,
  EqualitySection,
  SaveProfileState,
  UserProfile,
} from "@/types/profile";

const PRONOUN_OPTIONS = ["He/Him", "She/Her", "They/Them"];
const INITIAL_STATE: SaveProfileState = { status: "idle", message: "" };

/** Text inputs of "My Details", in display order. The two dropdowns are placed among them. */
const TEXT_FIELDS = {
  landlinePhone: { label: "Landline telephone number", type: "tel" },
  mobilePhone: { label: "Mobile telephone number", type: "tel" },
  skypeName: { label: "Skype name", type: "text" },
  websiteUrl: { label: "Website link (Facebook, Twitter, etc.)", type: "url" },
  workplaceName: {
    label: "Name of study/work place (e.g. employer name)",
    type: "text",
  },
  workplaceAddress: { label: "Address of study/ work", type: "text" },
  homeAddress: { label: "Home address (including post code)", type: "text" },
} as const;

type TextFieldName = keyof typeof TEXT_FIELDS;

/** Dropdowns of "Equality, LLDD and Health", in display order. */
const EQUALITY_FIELDS: { name: keyof EqualityDetails; label: string }[] = [
  { name: "ethnicity", label: "Ethnicity" },
  { name: "llddStatus", label: "Learner's LLDD and Health Status:" },
  { name: "sex", label: "Sex:" },
  { name: "primaryCondition", label: "Primary LLDD or Health Condition:" },
];

interface ProfileFormProps {
  profile: UserProfile;
  /** IANA time zone names offered in the Time Zone dropdown. */
  timeZones: string[];
  /** Where "Cancel" goes: the portal's dashboard. */
  cancelHref: string;
  /** TODO: point this at the real Email Preferences page. It 404s for now. */
  emailPreferencesHref: string;
  /** Text of the button that saves the form. */
  submitLabel?: string;
  /** The "Equality, LLDD and Health" section, which only a learner's profile has. */
  equality?: EqualitySection;
}

export function ProfileForm({
  profile,
  timeZones,
  cancelHref,
  emailPreferencesHref,
  submitLabel = "Save",
  equality,
}: ProfileFormProps) {
  const [state, formAction, isSaving] = useActionState(
    saveProfile,
    INITIAL_STATE,
  );
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [newLinks, setNewLinks] = useState<string[]>([]);

  /**
   * Sends the form, adding the files and links from the attachments box.
   * Submitting by hand, not through the form's `action`, stops React from
   * clearing what the user typed when the save fails.
   */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    newFiles.forEach((file) => formData.append("attachments", file));
    newLinks.forEach((link) => formData.append("attachmentLinks", link));
    startTransition(() => formAction(formData));
  }

  function renderTextField(name: TextFieldName) {
    const { label, type } = TEXT_FIELDS[name];

    return (
      <FilledField label={label} surface="white">
        <input
          name={name}
          type={type}
          defaultValue={profile[name]}
          placeholder="Text"
          className={filledControlClass}
        />
      </FilledField>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <AvatarPicker name={profile.name} currentUrl={profile.avatarUrl} />

        <ul className="space-y-2 rounded-lg border border-neutral-200 px-3 py-2.5 text-xs text-neutral-900">
          <li className="flex items-center gap-2">
            <SquareCheck className="size-4 shrink-0" aria-hidden="true" />
            This page was last updated on{" "}
            {formatDateTime(profile.lastUpdatedAt)}.
          </li>
          <li className="flex items-center gap-2">
            <SquareCheck className="size-4 shrink-0" aria-hidden="true" />
            <span>
              Please note emails are now managed on the{" "}
              <Link href={emailPreferencesHref} className="underline">
                Email Preferences
              </Link>{" "}
              page
            </span>
          </li>
        </ul>
      </div>

      <section className="rounded-lg bg-neutral-100 p-4">
        <h2 className="text-sm font-semibold text-neutral-900">My Details</h2>

        <div className="mt-3 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <SelectField
            name="pronouns"
            label="Pronouns"
            defaultValue={profile.pronouns}
            options={PRONOUN_OPTIONS}
          />
          {renderTextField("landlinePhone")}
          {renderTextField("mobilePhone")}
          {renderTextField("skypeName")}
          {renderTextField("websiteUrl")}
          {renderTextField("workplaceName")}
          {renderTextField("workplaceAddress")}
          <SelectField
            name="timeZone"
            label="Time Zone"
            defaultValue={profile.timeZone}
            options={timeZones}
          />
          {renderTextField("homeAddress")}
        </div>
      </section>

      <section className="rounded-lg bg-neutral-100 p-4">
        <h2 className="text-sm font-semibold text-neutral-900">
          Attachments (CV, qualification certificates & other professional
          documents)
        </h2>
        <div className="mt-3">
          <AttachmentsField
            existing={profile.attachments}
            files={newFiles}
            links={newLinks}
            onFilesChange={setNewFiles}
            onLinksChange={setNewLinks}
          />
        </div>
      </section>

      {equality && (
        <section className="rounded-lg bg-neutral-100 p-4">
          <h2 className="text-sm font-semibold text-neutral-900">
            Equality, LLDD and Health
          </h2>
          <div className="mt-3 grid gap-4 md:grid-cols-[1fr_2fr]">
            {EQUALITY_FIELDS.map(({ name, label }) => (
              <SelectField
                key={name}
                name={name}
                label={label}
                defaultValue={equality.values[name]}
                options={equality.options[name]}
                emptyLabel="Unknown"
              />
            ))}
          </div>
        </section>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex h-8 items-center rounded-md bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-700 disabled:opacity-60"
        >
          {isSaving ? "Saving…" : submitLabel}
        </button>
        <Link
          href={cancelHref}
          className="inline-flex h-8 items-center rounded-md border border-neutral-200 px-3 text-xs font-medium text-neutral-900 hover:bg-neutral-100"
        >
          Cancel
        </Link>
        <p
          role="status"
          className={cn(
            "text-xs",
            state.status === "error" ? "text-red-600" : "text-green-700",
          )}
        >
          {state.message}
        </p>
      </div>
    </form>
  );
}

interface SelectFieldProps {
  name: string;
  label: string;
  defaultValue: string;
  options: string[];
  /** Text of the first choice, which means "not set". */
  emptyLabel?: string;
}

function SelectField({
  name,
  label,
  defaultValue,
  options,
  emptyLabel = "None",
}: SelectFieldProps) {
  return (
    <FilledField label={label} surface="white" className="relative">
      <select
        name={name}
        defaultValue={defaultValue}
        className={cn(filledControlClass, "appearance-none pr-6")}
      >
        <option value="">{emptyLabel}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronsUpDown
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 size-4 text-neutral-500"
      />
    </FilledField>
  );
}
