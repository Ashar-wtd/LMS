import type { Metadata } from "next";
import { CalendarBoard } from "@/components/learner/calendar/calendar-board";
import { getLearnerPath, OWN_PORTFOLIO_ID } from "@/config/learner-portfolio";
import { getLearnerCalendar } from "@/lib/mock/calendar";

export const metadata: Metadata = {
  title: "Calendar",
};

export default async function LearnerCalendarPage() {
  const calendar = await getLearnerCalendar(OWN_PORTFOLIO_ID);

  return (
    <CalendarBoard
      calendar={calendar}
      backHref={getLearnerPath(OWN_PORTFOLIO_ID)}
    />
  );
}
