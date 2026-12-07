"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CompactField,
  compactControlBaseClass,
  compactControlClass,
} from "@/components/ui/compact-field";
import { EditableDate } from "@/components/ui/editable-date";
import { Panel } from "@/components/ui/panel";
import { QuickFillBox } from "@/components/ui/quick-fill-box";
import { SaveBar } from "@/components/ui/save-bar";
import type { AimUnits, UnitDates, UnitSchedule } from "@/types/learning-aims";

/** The three dates of a unit, in the order the columns show them. */
const DATE_COLUMNS = [
  { key: "plannedStartDate", label: "Planned Start Date" },
  { key: "actualStartDate", label: "Actual Start Date" },
  { key: "plannedEndDate", label: "Planned End Date" },
] as const;

const EMPTY_DATES: UnitDates = {
  plannedStartDate: "",
  actualStartDate: "",
  plannedEndDate: "",
};

const columnHeaderClass =
  "pb-2 text-left text-xs font-semibold text-neutral-900";

interface UnitsEditorProps {
  initialAims: AimUnits[];
  /** Address of the page that shows a unit's outcomes and criteria. */
  getUnitHref: (unitId: string) => string;
  cancelHref: string;
}

/**
 * The Units page: a quick-fill box, then each learning aim's units with a
 * weighting and three dates.
 * TODO: nothing here is sent to a server yet. `handleSave` is where the
 * weightings and dates should go to the API.
 */
export function UnitsEditor({
  initialAims,
  getUnitHref,
  cancelHref,
}: UnitsEditorProps) {
  const [aims, setAims] = useState(initialAims);
  const [quickFill, setQuickFill] = useState(EMPTY_DATES);
  const [message, setMessage] = useState("");

  function updateUnits(
    update: (unit: UnitSchedule, aimId: string) => UnitSchedule,
  ) {
    setAims((current) =>
      current.map((aim) => ({
        ...aim,
        units: aim.units.map((unit) => update(unit, aim.aimId)),
      })),
    );
    setMessage("");
  }

  function updateUnit(
    aimId: string,
    unitId: string,
    changes: Partial<UnitSchedule>,
  ) {
    // The same unit id can appear under two aims, so both ids are checked.
    updateUnits((unit, unitAimId) =>
      unitAimId === aimId && unit.id === unitId
        ? { ...unit, ...changes }
        : unit,
    );
  }

  /** Copies every quick-fill date that has a value onto every unit. */
  function handleQuickFill() {
    const filled = Object.fromEntries(
      Object.entries(quickFill).filter(([, value]) => value !== ""),
    );
    updateUnits((unit) => ({ ...unit, ...filled }));
  }

  function handleSave() {
    setMessage(
      "The units were not saved. Saving is not connected to a server yet.",
    );
  }

  return (
    <Panel title="Units">
      <div className="space-y-4">
        <QuickFillBox
          onApply={handleQuickFill}
          className="grid gap-3 sm:grid-cols-3"
        >
          {DATE_COLUMNS.map(({ key, label }) => (
            <CompactField key={key} label={label}>
              <input
                type="date"
                value={quickFill[key]}
                onChange={(event) =>
                  setQuickFill({ ...quickFill, [key]: event.target.value })
                }
                className={compactControlClass}
              />
            </CompactField>
          ))}
        </QuickFillBox>

        {aims.length === 0 && (
          <p className="py-6 text-center text-xs text-neutral-500">
            No units have been selected for this learner yet.
          </p>
        )}
        {aims.map((aim) => (
          <section
            key={aim.aimId}
            className="rounded-lg border border-neutral-200 p-3"
          >
            <h2 className="rounded-md bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-900">
              {aim.aimName}
            </h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[44rem] table-fixed border-collapse">
                <thead>
                  <tr>
                    <th scope="col" className={columnHeaderClass}>
                      Unit
                    </th>
                    <th scope="col" className={columnHeaderClass}>
                      Weighting (Number)
                    </th>
                    {DATE_COLUMNS.map(({ key, label }) => (
                      <th key={key} scope="col" className={columnHeaderClass}>
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {aim.units.map((unit) => (
                    <tr key={unit.id}>
                      <th
                        scope="row"
                        className="py-1 text-left text-xs font-normal"
                      >
                        <Link
                          href={getUnitHref(unit.id)}
                          className="text-blue-600 hover:underline"
                        >
                          {unit.name}
                        </Link>
                      </th>
                      <td className="py-1">
                        <input
                          type="number"
                          min={0}
                          step="any"
                          inputMode="decimal"
                          value={unit.weighting ?? ""}
                          onChange={(event) =>
                            updateUnit(aim.aimId, unit.id, {
                              weighting:
                                event.target.value === ""
                                  ? null
                                  : Number(event.target.value),
                            })
                          }
                          aria-label={`Weighting of ${unit.name}`}
                          className={`${compactControlBaseClass} w-16`}
                        />
                      </td>
                      {DATE_COLUMNS.map(({ key, label }) => (
                        <td key={key} className="py-1">
                          <EditableDate
                            label={`${label.toLowerCase()} of ${unit.name}`}
                            value={unit[key]}
                            onChange={(value) =>
                              updateUnit(aim.aimId, unit.id, { [key]: value })
                            }
                          />
                        </td>
                      ))}
                    </tr>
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
    </Panel>
  );
}
