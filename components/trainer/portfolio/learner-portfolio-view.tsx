import { Suspense } from "react";
import { ChartColumn, ChartLine, Lightbulb } from "lucide-react";
import { ChartLegend } from "@/components/charts/chart-legend";
import { ProgressGauge } from "@/components/charts/progress-gauge";
import { CalendarCard } from "@/components/trainer/dashboard/calendar-card";
import { StatCard } from "@/components/trainer/dashboard/stat-card";
import { TaskDueCard } from "@/components/trainer/dashboard/task-due-card";
import { LearnerActivityForm } from "@/components/trainer/learner-activity-form";
import { InformationOptions } from "@/components/trainer/portfolio/information-options";
import {
  LearnerWelcome,
  PrimaryTrainerCard,
} from "@/components/trainer/portfolio/learner-welcome";
import { LearningAimsTable } from "@/components/trainer/portfolio/learning-aims-table";
import { PortfolioPopUps } from "@/components/trainer/portfolio/portfolio-pop-ups";
import { PortfolioNav } from "@/components/trainer/portfolio/portfolio-nav";
import {
  SummaryCard,
  SummaryFigure,
} from "@/components/trainer/portfolio/summary-card";
import { WorkplaceBar } from "@/components/trainer/portfolio/workplace-bar";
import { Panel } from "@/components/ui/panel";
import { CHART_COLORS } from "@/config/chart-colors";
import {
  getInformationLinks,
  getLearnerPath,
  getPanelQuery,
  isOwnPortfolio,
  LEARNER_CALENDAR_PATH,
  LEARNER_PORTAL_PATH,
  type PortfolioTab,
} from "@/config/learner-portfolio";
import { formatShortDate } from "@/lib/format";
import type { LearnerPortfolio } from "@/types/learner-portfolio";

/** Shows a count with at least two digits, as the design does: 1 becomes "01". */
const twoDigits = (value: number) => String(value).padStart(2, "0");

interface LearnerPortfolioViewProps {
  portfolio: LearnerPortfolio;
  /** Which tab's shortcut buttons to show. The rest of the page is the same. */
  activeTab?: PortfolioTab;
}

/**
 * A learner's portfolio, as shown under each of its four tabs. A trainer sees
 * it with the learner picker on top. The learner sees it as their dashboard.
 */
export function LearnerPortfolioView({
  portfolio,
  activeTab = "Activity",
}: LearnerPortfolioViewProps) {
  const { learnerId, progressPercent, planOfActivity, offTheJob } = portfolio;
  // The learner's own dashboard is this same page with a different top.
  const isOwn = isOwnPortfolio(learnerId);

  return (
    <div className="space-y-5">
      {isOwn ? (
        <LearnerWelcome
          learnerName={portfolio.learnerName}
          safeguarding={portfolio.safeguarding}
          helpHref={`${LEARNER_PORTAL_PATH}/help`}
        />
      ) : (
        <>
          <h1 className="sr-only">{portfolio.learnerName}&apos;s portfolio</h1>

          <Panel title="Learner's Activity">
            <LearnerActivityForm
              cohorts={[portfolio.cohort]}
              action="/trainer/portfolio"
              defaultCohortId={portfolio.cohort.id}
              defaultLearner={portfolio.learnerName}
            />
          </Panel>
        </>
      )}

      <PortfolioNav
        learnerId={learnerId}
        activeTab={activeTab}
        progressPercent={progressPercent}
        aside={
          isOwn && <PrimaryTrainerCard trainer={portfolio.primaryTrainer} />
        }
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <StatCard kicker="Statistics" title="Overall & target progress">
          <ProgressGauge
            label="Overall progress"
            value={progressPercent}
            color={CHART_COLORS.green}
            className="mx-auto size-44"
          />
          <div className="mt-5">
            <ChartLegend
              centered
              items={[
                {
                  label: "Progress",
                  value: `${progressPercent}%`,
                  color: CHART_COLORS.green,
                },
                {
                  label: "Due",
                  value: `${100 - progressPercent}%`,
                  color: CHART_COLORS.greenLight,
                },
              ]}
            />
          </div>
        </StatCard>

        <CalendarCard
          range={portfolio.calendarRange}
          // Only the learner's own portal has the full calendar.
          calendarHref={isOwn ? LEARNER_CALENDAR_PATH : undefined}
        />
        <TaskDueCard counts={portfolio.tasksDue} />

        <SummaryCard
          icon={Lightbulb}
          title="Plan Of Activity/action"
          description="View pending and completed Plan Of Activity/action"
          href={getPanelQuery("plans")}
        >
          <SummaryFigure label="Pending:">
            {twoDigits(planOfActivity.pending)}
            <span className="mx-1.5 font-normal text-neutral-300">/</span>
            {twoDigits(planOfActivity.total)}
          </SummaryFigure>
        </SummaryCard>

        <SummaryCard
          icon={ChartLine}
          title="View the learner's Off-The-Job training record"
          description="Hours recorded against the learner's off-the-job target."
          href={getLearnerPath(learnerId, "off-the-job")}
        >
          <SummaryFigure label="OTJ Total:">
            {offTheJob.completedHours}
            <span className="mx-1.5 font-normal text-neutral-300">/</span>
            {offTheJob.totalHours}
          </SummaryFigure>
          <SummaryFigure label="Status">
            <span className="block w-32 rounded-md bg-neutral-100 text-center text-sm">
              {offTheJob.statusPercent}%
            </span>
          </SummaryFigure>
        </SummaryCard>

        <SummaryCard
          icon={ChartColumn}
          title="Progress Reviews"
          description="View the learner's progress reviews."
          href={getLearnerPath(learnerId, "progress-reviews")}
        >
          <SummaryFigure label="Next Set:">
            {portfolio.nextProgressReviewDate
              ? formatShortDate(portfolio.nextProgressReviewDate)
              : "None"}
          </SummaryFigure>
        </SummaryCard>
      </div>

      <WorkplaceBar
        workplace={portfolio.workplace}
        workplaceHref={
          isOwn
            ? `${LEARNER_PORTAL_PATH}/workplace`
            : `/trainer/workplaces/${portfolio.workplace.id}`
        }
        mentorName={portfolio.mentorName}
        phoneNumber={portfolio.phoneNumber}
        email={portfolio.email}
      />

      <div className="grid items-start gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <LearningAimsTable
            aims={portfolio.learningAims}
            startCollapsed={isOwn}
          />
        </div>
        <InformationOptions
          learnerName={portfolio.learnerName}
          // A learner reaches their own profile from the menu under their name.
          profile={isOwn ? undefined : portfolio.profile}
          links={getInformationLinks(portfolio)}
        />
      </div>

      {/* Lists that open as pop-ups. They read the address to know when to open. */}
      <Suspense fallback={null}>
        <PortfolioPopUps learnerId={learnerId} />
      </Suspense>
    </div>
  );
}
