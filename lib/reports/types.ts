import type { ReactNode } from "react";
import type { ReportFilterOptions } from "@/types/reports";

/** Values of a report's criteria, keyed by criterion name. "" means "any". */
export type ReportCriteriaValues = Record<string, string>;

export interface CriteriaChoice {
  value: string;
  label: string;
}

interface CriterionBase {
  /** Query parameter the value is sent as. */
  name: string;
  label: string;
}

export interface DateCriterion extends CriterionBase {
  type: "date";
}

export interface SelectCriterion extends CriterionBase {
  type: "select";
  /** Text of the first option, which leaves the criterion unset. */
  anyLabel: string;
  /** Fixed choices, for criteria that are the same for everyone. */
  choices?: CriteriaChoice[];
  /** Or: take the choices from this list of the shared filter options. */
  choicesFrom?: keyof ReportFilterOptions;
}

export type ReportCriterion = DateCriterion | SelectCriterion;

export interface ReportColumn<Row> {
  header: string;
  /** Plain-text value: shown in the table and written to the CSV export. */
  value: (row: Row) => string;
  /** Custom table cell, such as a link or a progress bar. Defaults to `value`. */
  render?: (row: Row) => ReactNode;
}

/** What you write to add a report. See lib/reports/definitions. */
export interface ReportConfig<Row> {
  /** Last part of the report's address: /trainer/reports/<slug>. */
  slug: string;
  title: string;
  criteria: ReportCriterion[];
  columns: ReportColumn<Row>[];
  /** Loads the rows that match the criteria. */
  getRows: (criteria: ReportCriteriaValues) => Promise<Row[]>;
  getRowKey: (row: Row) => string;
}

export interface ReportCell {
  text: string;
  content: ReactNode;
}

export interface ReportRow {
  key: string;
  cells: ReportCell[];
}

/** A report with its row type hidden, so every report can be handled the same way. */
export interface ReportDefinition {
  slug: string;
  title: string;
  criteria: ReportCriterion[];
  headers: string[];
  getRows: (criteria: ReportCriteriaValues) => Promise<ReportRow[]>;
}
