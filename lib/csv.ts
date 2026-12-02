/** Characters that make a spreadsheet treat a cell as a formula. */
const FORMULA_PREFIX = /^[=+\-@\t\r]/;

/** A plain number such as "-52" or "206.59", which is safe to leave as it is. */
const PLAIN_NUMBER = /^-?\d+(\.\d+)?$/;

function escapeCell(value: string): string {
  // A leading apostrophe stops spreadsheets from running the cell as a formula.
  const isFormulaLike = FORMULA_PREFIX.test(value) && !PLAIN_NUMBER.test(value);
  const safe = isFormulaLike ? `'${value}` : value;
  return /[",\r\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
}

/** Rows of text as CSV, with a header row first. */
export function toCsv(headers: string[], rows: string[][]): string {
  return [headers, ...rows]
    .map((row) => row.map(escapeCell).join(","))
    .join("\r\n");
}
