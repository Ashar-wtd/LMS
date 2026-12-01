/** "2026-04-19" becomes "19/04/2026". */
export function formatShortDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  return `${day}/${month}/${year}`;
}
