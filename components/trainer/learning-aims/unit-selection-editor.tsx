"use client";

import Link from "next/link";
import { useState } from "react";
import { InlineSelect } from "@/components/ui/inline-select";
import { Panel } from "@/components/ui/panel";
import { SaveBar } from "@/components/ui/save-bar";
import {
  formatGroupTitle,
  getUnitSelectionError,
  SKILLS_SCAN_LABELS,
} from "@/lib/learning-aims";
import type {
  AimUnitSelection,
  SelectableUnit,
  SkillsScan,
  UnitsRequired,
} from "@/types/learning-aims";

const UNITS_REQUIRED_LABELS: Record<UnitsRequired, string> = {
  required: "Required",
  override: "Override",
};

const HEADERS = [
  "Select",
  "Unit Code",
  "Unit Title",
  "Skills Scan",
  "Add Comments",
];

interface UnitSelectionEditorProps {
  initialSelections: AimUnitSelection[];
  /** Address of the page that shows a unit's outcomes and criteria. */
  getUnitHref: (unitId: string) => string;
  cancelHref: string;
}

/**
 * The Unit Selection page: choose a learning aim, then tick its units and
 * record a skills scan and a comment for each.
 * TODO: nothing here is sent to a server yet. `handleSave` is where the
 * choices should go to the API.
 */
export function UnitSelectionEditor({
  initialSelections,
  getUnitHref,
  cancelHref,
}: UnitSelectionEditorProps) {
  const [selections, setSelections] = useState(initialSelections);
  const [aimId, setAimId] = useState(initialSelections[0]?.aimId ?? "");
  const [message, setMessage] = useState("");

  const selection = selections.find((item) => item.aimId === aimId);

  function updateSelection(
    update: (item: AimUnitSelection) => AimUnitSelection,
  ) {
    setSelections((current) =>
      current.map((item) => (item.aimId === aimId ? update(item) : item)),
    );
    setMessage("");
  }

  function updateUnit(unitId: string, changes: Partial<SelectableUnit>) {
    updateSelection((item) => ({
      ...item,
      groups: item.groups.map((group) => ({
        ...group,
        units: group.units.map((unit) =>
          unit.id === unitId ? { ...unit, ...changes } : unit,
        ),
      })),
    }));
  }

  function handleSave() {
    // Every learning aim is checked, not only the one on screen.
    const problem = selections.map(getUnitSelectionError).find(Boolean);
    setMessage(
      problem ??
        "The unit selection was not saved. Saving is not connected to a server yet.",
    );
  }

  return (
    <Panel title="Unit Selection">
      {!selection ? (
        <p className="py-6 text-center text-xs text-neutral-500">
          This learner has no learning aims to choose units for.
        </p>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <InlineSelect
              stacked
              label="Select Learning Aim:"
              value={aimId}
              onChange={(id) => {
                setAimId(id);
                setMessage("");
              }}
              options={selections.map((item) => ({
                value: item.aimId,
                label: item.aimName,
              }))}
            />
            <fieldset>
              <legend className="text-xs font-semibold text-neutral-900">
                Units Required
              </legend>
              <div className="mt-2 flex h-8 items-center gap-4">
                {(Object.keys(UNITS_REQUIRED_LABELS) as UnitsRequired[]).map(
                  (unitsRequired) => (
                    <label
                      key={unitsRequired}
                      className="flex items-center gap-2 text-xs text-neutral-900"
                    >
                      <input
                        type="radio"
                        name="units-required"
                        checked={selection.unitsRequired === unitsRequired}
                        onChange={() =>
                          updateSelection((item) => ({
                            ...item,
                            unitsRequired,
                          }))
                        }
                        className="size-4 accent-neutral-900"
                      />
                      {UNITS_REQUIRED_LABELS[unitsRequired]}
                    </label>
                  ),
                )}
              </div>
            </fieldset>
          </div>

          {selection.groups.map((group, index) => (
            <section key={group.id}>
              <h2 className="text-sm font-semibold text-neutral-900">
                {formatGroupTitle(group, index + 1)}
              </h2>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[46rem] border-collapse text-center text-xs text-neutral-900">
                  <thead>
                    <tr className="border-b border-neutral-200 text-neutral-500">
                      {HEADERS.map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="px-3 py-2.5 font-normal [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {group.units.map((unit) => (
                      <UnitRow
                        key={unit.id}
                        unit={unit}
                        href={getUnitHref(unit.id)}
                        onChange={(changes) => updateUnit(unit.id, changes)}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}

          <SaveBar
            onSave={handleSave}
            cancelHref={cancelHref}
            message={message}
          />
        </div>
      )}
    </Panel>
  );
}

interface UnitRowProps {
  unit: SelectableUnit;
  href: string;
  onChange: (changes: Partial<SelectableUnit>) => void;
}

function UnitRow({ unit, href, onChange }: UnitRowProps) {
  const name = `${unit.code} ${unit.title}`;
  const linkClass = "text-blue-600 hover:underline";

  return (
    <tr className="border-b border-neutral-200">
      <td className="px-3 py-3">
        <input
          type="checkbox"
          checked={unit.isSelected}
          onChange={(event) => onChange({ isSelected: event.target.checked })}
          aria-label={`Select ${name}`}
          className="size-4 accent-neutral-900"
        />
      </td>
      <td className="px-3 py-3">
        <Link href={href} className={linkClass}>
          {unit.code}
        </Link>
      </td>
      <td className="px-3 py-3">
        <Link href={href} className={linkClass}>
          {unit.title}
        </Link>
      </td>
      <td className="px-3 py-3">
        <fieldset className="flex flex-wrap justify-center gap-x-4 gap-y-1">
          <legend className="sr-only">Skills scan for {name}</legend>
          {(Object.keys(SKILLS_SCAN_LABELS) as SkillsScan[]).map(
            (skillsScan) => (
              <label key={skillsScan} className="flex items-center gap-1.5">
                <input
                  type="radio"
                  name={`skills-scan-${unit.id}`}
                  checked={unit.skillsScan === skillsScan}
                  onChange={() => onChange({ skillsScan })}
                  className="size-3.5 accent-neutral-900"
                />
                {SKILLS_SCAN_LABELS[skillsScan]}
              </label>
            ),
          )}
        </fieldset>
      </td>
      <td className="px-3 py-3">
        <input
          type="text"
          value={unit.comment}
          onChange={(event) => onChange({ comment: event.target.value })}
          aria-label={`Comments on ${name}`}
          className="h-7 w-full min-w-32 rounded-md border border-neutral-300 bg-white px-2 text-xs text-neutral-900 outline-none focus:border-neutral-900"
        />
      </td>
    </tr>
  );
}
