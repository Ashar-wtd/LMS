/** The current local date and time as "YYYY-MM-DDTHH:mm". */
export function getLocalIsoNow(): string {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}` +
    `T${pad(now.getHours())}:${pad(now.getMinutes())}`
  );
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** An ISO date, "YYYY-MM-DD", as a count of days, so two dates can be subtracted. */
export function toDayNumber(iso: string): number {
  const [year, month, day] = iso.split("-").map(Number);
  return Date.UTC(year, month - 1, day) / DAY_MS;
}

/** An ISO date moved on by a number of days. A negative number moves it back. */
export function addDays(iso: string, days: number): string {
  return new Date((toDayNumber(iso) + days) * DAY_MS)
    .toISOString()
    .slice(0, 10);
}
