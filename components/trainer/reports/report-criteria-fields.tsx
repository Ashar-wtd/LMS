import {
  CriteriaDateField,
  CriteriaSelectField,
} from "@/components/trainer/reports/report-criteria-form";
import type {
  ReportCriteriaValues,
  ReportCriterion,
} from "@/lib/reports/types";
import type { ReportFilterOptions } from "@/types/reports";

interface ReportCriteriaFieldsProps {
  criteria: ReportCriterion[];
  /** The values currently applied. */
  values: ReportCriteriaValues;
  options: ReportFilterOptions;
}

/** Renders the right field for each of a report's criteria. */
export function ReportCriteriaFields({
  criteria,
  values,
  options,
}: ReportCriteriaFieldsProps) {
  return criteria.map((criterion) => {
    const shared = {
      name: criterion.name,
      label: criterion.label,
      defaultValue: values[criterion.name],
    };

    if (criterion.type === "date") {
      return <CriteriaDateField key={criterion.name} {...shared} />;
    }

    const choices =
      criterion.choices ??
      (criterion.choicesFrom
        ? options[criterion.choicesFrom].map(({ id, name }) => ({
            value: id,
            label: name,
          }))
        : []);

    return (
      <CriteriaSelectField
        key={criterion.name}
        {...shared}
        options={[{ value: "", label: criterion.anyLabel }, ...choices]}
      />
    );
  });
}
