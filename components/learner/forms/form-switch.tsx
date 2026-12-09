"use client";

import { useRouter } from "next/navigation";
import { InlineSelect } from "@/components/ui/inline-select";
import { getOwnFormPath } from "@/config/learner-portfolio";
import { OWN_FORMS, type OwnFormId } from "@/config/forms";

interface FormSwitchProps {
  /** The form whose copies are on screen. */
  formId: OwnFormId;
}

/** "Form" dropdown: opens the list of the form that is picked. */
export function FormSwitch({ formId }: FormSwitchProps) {
  const router = useRouter();

  return (
    <InlineSelect
      label="Form:"
      value={formId}
      onChange={(id) => router.push(getOwnFormPath(id as OwnFormId))}
      options={Object.entries(OWN_FORMS).map(([value, { name }]) => ({
        value,
        label: name,
      }))}
    />
  );
}
