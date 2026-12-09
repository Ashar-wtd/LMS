import type { Metadata } from "next";
import { IqaDashboardStats } from "@/components/iqa/dashboard/iqa-dashboard-stats";
import { FormCategoryLinks } from "@/components/trainer/form-category-links";
import { CollapsibleSection } from "@/components/ui/collapsible-section";
import { OptionsPanel } from "@/components/ui/options-panel";
import { IQA_DATABASE_REPORTS, IQA_OTHER_OPTIONS } from "@/config/iqa-nav";
import { getIqaDashboardData } from "@/lib/mock/iqa-dashboard";

export const metadata: Metadata = {
  title: "IQA Dashboard",
};

export default async function IqaDashboardPage() {
  const dashboard = await getIqaDashboardData();

  return (
    <div className="space-y-5">
      <h1 className="sr-only">Dashboard</h1>

      <CollapsibleSection title="IQA Dashboard" defaultOpen>
        <IqaDashboardStats data={dashboard} />
      </CollapsibleSection>

      {/* TODO: the design shows these two sections closed, so what is inside them is not known yet. */}
      <CollapsibleSection title="Learner">
        <NotDesigned />
      </CollapsibleSection>
      <CollapsibleSection title="Trainers">
        <NotDesigned />
      </CollapsibleSection>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-5">
          {IQA_DATABASE_REPORTS.map((group) => (
            <section key={group.title}>
              <h2 className="mb-3 text-base font-semibold text-neutral-900">
                {group.title}
              </h2>
              <FormCategoryLinks categories={group.links} />
            </section>
          ))}
        </div>

        <OptionsPanel title="Other Options" links={IQA_OTHER_OPTIONS} />
      </div>
    </div>
  );
}

function NotDesigned() {
  return (
    <p className="text-sm text-neutral-500">
      This section has not been designed yet.
    </p>
  );
}
