/** "2026-04-19" becomes "19/04/2026". */
export function formatShortDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  return `${day}/${month}/${year}`;
}

/** "2025-02-07T08:15" becomes "07/02/25 08:15". */
export function formatShortDateTime(iso: string): string {
  const [date, time] = iso.split("T");
  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year.slice(2)} ${time.slice(0, 5)}`;
}

/** "2024-12-19T01:59" becomes "19/12/2024 01:59". */
export function formatDateTime(iso: string): string {
  const [date, time] = iso.split("T");
  return `${formatShortDate(date)} ${time.slice(0, 5)}`;
}

/** "2025-06-24T14:53:19" becomes "24/06/2025 14:53:19". */
export function formatDateTimeWithSeconds(iso: string): string {
  const [date, time] = iso.split("T");
  return `${formatShortDate(date)} ${time.slice(0, 8)}`;
}

/** A date for display, or "" when it is not set. */
export function formatOptionalDate(iso: string | null): string {
  return iso ? formatShortDate(iso) : "";
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** "2025-02-10" becomes "Mon 10/02/2025". */
export function formatWeekdayDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  // Built in UTC so the weekday is the same whatever the time zone.
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return `${WEEKDAYS[weekday]} ${formatShortDate(iso)}`;
}

/** "10:22" becomes "10:22 AM", and "13:05" becomes "01:05 PM". */
export function formatTime12h(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const hour12 = hours % 12 || 12;
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(hour12)}:${pad(minutes)} ${hours < 12 ? "AM" : "PM"}`;
}
