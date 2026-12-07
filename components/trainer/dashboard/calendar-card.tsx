import { StatCard } from "@/components/trainer/dashboard/stat-card";
import { VisitCalendar } from "@/components/trainer/dashboard/visit-calendar";
import type { DateRange } from "@/types/trainer-dashboard";

interface CalendarCardProps {
  /** Range selected when the card first renders. */
  range: DateRange | null;
}

/** "Calendar" card. It opens on the month of the range, or on the current month. */
export function CalendarCard({ range }: CalendarCardProps) {
  const initialMonth = range
    ? {
        year: Number(range.start.slice(0, 4)),
        month: Number(range.start.slice(5, 7)) - 1,
      }
    : undefined;

  return (
    <StatCard kicker="Calendar">
      {/* TODO: pass onRangeChange from a client component to reload the data. */}
      <VisitCalendar initialMonth={initialMonth} defaultRange={range} />
    </StatCard>
  );
}
