import Link from "next/link";
import { Plus } from "lucide-react";
import { FormSwitch } from "@/components/learner/forms/form-switch";
import { OwnFormEditor } from "@/components/learner/forms/own-form-editor";
import { InstanceTable } from "@/components/trainer/forms/instance-table";
import { AutoSubmitDate } from "@/components/ui/auto-submit-date";
import { smallButtonClass } from "@/components/ui/button-styles";
import { PageHeading } from "@/components/ui/page-heading";
import { Panel } from "@/components/ui/panel";
import { NEW_INSTANCE_ID, OWN_FORMS, type OwnFormId } from "@/config/forms";
import {
  getLearnerPath,
  getOwnFormPath,
  OWN_PORTFOLIO_ID,
} from "@/config/learner-portfolio";
import {
  getOwnFormInstances,
  getOwnFormSignatories,
} from "@/lib/mock/learner-forms";
import { getParam, type SearchParams } from "@/lib/search-params";

const FILTER_FORM_ID = "form-instance-filters";

interface OwnFormInstancesProps {
  formId: OwnFormId;
  /** The date filters, as they are in the address. */
  searchParams: SearchParams;
}

/** The learner's saved copies of one form, with a button that starts a new one. */
export async function OwnFormInstances({
  formId,
  searchParams,
}: OwnFormInstancesProps) {
  const dateFrom = getParam(searchParams, "dateFrom");
  const dateTo = getParam(searchParams, "dateTo");
  const instances = await getOwnFormInstances(formId, { dateFrom, dateTo });

  return (
    <div className="space-y-4">
      <PageHeading
        title={OWN_FORMS[formId].name}
        backHref={getLearnerPath(OWN_PORTFOLIO_ID, "forms")}
        backLabel="Back to dashboard"
      />

      <Panel
        title="Instances"
        action={
          <Link
            href={getOwnFormPath(formId, NEW_INSTANCE_ID)}
            className={smallButtonClass}
          >
            Create New Instances
            <Plus className="size-3.5" aria-hidden="true" />
          </Link>
        }
      >
        <div className="space-y-4">
          {/* A plain GET form: the date boxes belong to it by its id. */}
          <form id={FILTER_FORM_ID} method="get" className="hidden" />

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <AutoSubmitDate
              formId={FILTER_FORM_ID}
              name="dateFrom"
              label="Date From:"
              value={dateFrom}
            />
            <AutoSubmitDate
              formId={FILTER_FORM_ID}
              name="dateTo"
              label="Date To:"
              value={dateTo}
            />
            <FormSwitch formId={formId} />
          </div>

          <InstanceTable
            instances={instances}
            basePath={getOwnFormPath(formId)}
          />
        </div>
      </Panel>
    </div>
  );
}

interface OwnFormInstanceProps {
  formId: OwnFormId;
  /** `NEW_INSTANCE_ID` for a copy that is just being started. */
  instanceId: string;
}

/**
 * One copy of a form, to fill in.
 * TODO: load the saved answers of `instanceId`. A saved copy opens blank for now.
 */
export async function OwnFormInstance({
  formId,
  instanceId,
}: OwnFormInstanceProps) {
  const listHref = getOwnFormPath(formId);
  const signatories = await getOwnFormSignatories();
  const { name } = OWN_FORMS[formId];

  return (
    <div className="space-y-5">
      <PageHeading
        title={instanceId === NEW_INSTANCE_ID ? `Create ${name}` : name}
        backHref={listHref}
        backLabel={`Back to ${name}`}
      />
      <OwnFormEditor
        formId={formId}
        signatories={signatories}
        listHref={listHref}
      />
    </div>
  );
}
