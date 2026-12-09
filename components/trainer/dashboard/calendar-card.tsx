import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StatCard } from "@/components/trainer/dashboard/stat-card";
import { VisitCalendar } from "@/components/trainer/dashboard/visit-calendar";
import type { DateRange } from "@/types/trainer-dashboard";

interface CalendarCardProps {
  /** Range selected when the card first renders. */
  range: DateRange | null;
  /** Address of the full calendar, for a link under the month. */
  calendarHref?: string;
}

/** "Calendar" card. It opens on the month of the range, or on the current month. */
export function CalendarCard({ range, calendarHref }: CalendarCardProps) {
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
      {calendarHref && (
        <Link
          href={calendarHref}
          className="mt-3 inline-flex items-center gap-1 self-end text-xs font-medium text-neutral-900 underline underline-offset-2 hover:no-underline"
        >
          Open calendar
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      )}
    </StatCard>
  );
}
