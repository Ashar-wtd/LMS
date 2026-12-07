"use client";

import Link from "next/link";
import { useState } from "react";
import {
  WitnessContactSection,
  WitnessCriteriaSection,
  WitnessDocumentsSection,
  WitnessTypeSection,
} from "@/components/trainer/witnesses/witness-sections";
import { PlanSectionNav } from "@/components/trainer/visits/plan-section-nav";
import {
  smallButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { Panel } from "@/components/ui/panel";
import { SignatureField } from "@/components/ui/signature-field";
import {
  getWitnessProblem,
  WITNESS_SECTIONS,
  type WitnessSection,
} from "@/lib/witnesses";
import type { PlanSignatory } from "@/types/visits";
import type { WitnessDetails, WitnessDocument } from "@/types/witnesses";

const SECTION_ORDER = Object.keys(WITNESS_SECTIONS) as WitnessSection[];

interface WitnessFormProps {
  initialDetails: WitnessDetails;
  signatories: PlanSignatory[];
  /** Documents already saved with the witness. */
  savedDocuments?: WitnessDocument[];
  /** Show a saved witness without letting anything be changed. */
  readOnly?: boolean;
  /** Where "Cancel" goes: the learner's list of witnesses. */
  listHref: string;
}

/**
 * The expert witness form: five sections that "Information & Options"
 * switches between. It creates a witness, or shows a saved one read-only.
 * TODO: nothing here is sent to a server yet. `handleSave` is where the
 * witness and its files should go to the API.
 */
export function WitnessForm({
  initialDetails,
  signatories,
  savedDocuments = [],
  readOnly = false,
  listHref,
}: WitnessFormProps) {
  const [section, setSection] = useState<WitnessSection>("type");
  const [details, setDetails] = useState(initialDetails);
  const [files, setFiles] = useState<File[]>([]);
  const [signedIds, setSignedIds] = useState(() =>
    signatories.filter((s) => s.isSigned).map((s) => s.id),
  );
  const [message, setMessage] = useState("");

  const nextSection = SECTION_ORDER[SECTION_ORDER.indexOf(section) + 1];
  const sectionProps = {
    details,
    onChange: (changes: Partial<WitnessDetails>) => {
      setDetails((current) => ({ ...current, ...changes }));
      setMessage("");
    },
  };

  function openSection(next: WitnessSection) {
    setSection(next);
    setMessage("");
  }

  function handleSave() {
    const problem = getWitnessProblem(details);

    if (problem) {
      // Open the section that needs attention, and say what is missing there.
      setSection(problem.section);
      setMessage(problem.message);
      return;
    }
    setMessage(
      "The witness was not saved. Saving is not connected to a server yet.",
    );
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[17rem_1fr]">
      <PlanSectionNav
        label="Sections of the witness form"
        sections={WITNESS_SECTIONS}
        current={section}
        onSelect={openSection}
      />

      <Panel title={WITNESS_SECTIONS[section]}>
        <div className="space-y-4">
          {/* A disabled fieldset switches off every control inside it. */}
          <fieldset disabled={readOnly} className="min-w-0">
            <legend className="sr-only">{WITNESS_SECTIONS[section]}</legend>
            {section === "type" && <WitnessTypeSection {...sectionProps} />}
            {section === "contact" && (
              <WitnessContactSection {...sectionProps} />
            )}
            {section === "criteria" && (
              <WitnessCriteriaSection {...sectionProps} />
            )}
            {section === "documents" && (
              <WitnessDocumentsSection
                {...sectionProps}
                savedDocuments={savedDocuments}
                files={files}
                onFilesChange={setFiles}
                readOnly={readOnly}
              />
            )}
            {section === "declarations" && (
              <div className="space-y-3">
                {signatories.map((signatory) => (
                  <SignatureField
                    key={signatory.id}
                    signature={signatory}
                    name={`signed-${signatory.id}`}
                    disabled={readOnly || !signatory.canSign}
                    checked={signedIds.includes(signatory.id)}
                    onChange={(isSigned) =>
                      setSignedIds((ids) =>
                        isSigned
                          ? [...ids, signatory.id]
                          : ids.filter((id) => id !== signatory.id),
                      )
                    }
                  />
                ))}
              </div>
            )}
          </fieldset>

          <div className="flex flex-wrap items-center justify-end gap-2">
            <p role="status" className="mr-auto text-xs text-red-600">
              {message}
            </p>
            {nextSection ? (
              <button
                type="button"
                onClick={() => openSection(nextSection)}
                className={smallButtonClass}
              >
                Next
              </button>
            ) : (
              !readOnly && (
                <button
                  type="button"
                  onClick={handleSave}
                  className={smallButtonClass}
                >
                  Save
                </button>
              )
            )}
            <Link href={listHref} className={smallSecondaryButtonClass}>
              Cancel
            </Link>
          </div>
        </div>
      </Panel>
    </div>
  );
}
