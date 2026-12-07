"use client";

import { useRouter } from "next/navigation";
import { InlineSelect } from "@/components/ui/inline-select";
import { getLearnerPath } from "@/config/learner-portfolio";
import type { NamedOption } from "@/types/templates";

interface LearnerSwitchProps {
  learners: NamedOption[];
  /** The learner whose visits are on screen. */
  learnerId: string;
}

/** "Select learner" dropdown: opens the Visits page of the learner that is picked. */
export function LearnerSwitch({ learners, learnerId }: LearnerSwitchProps) {
  const router = useRouter();

  return (
    <InlineSelect
      label="Select learner:"
      value={learnerId}
      onChange={(id) => router.push(getLearnerPath(id, "visits"))}
      options={learners.map(({ id, name }) => ({ value: id, label: name }))}
    />
  );
}
