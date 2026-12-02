import { AutoSubmitSelect } from "@/components/ui/auto-submit-select";
import { PAGE_SIZE_OPTIONS } from "@/lib/pagination";

interface RecordsPerPageSelectProps {
  /** `id` of the form this select belongs to. Changing it submits that form. */
  formId: string;
  value: number;
}

export function RecordsPerPageSelect({
  formId,
  value,
}: RecordsPerPageSelectProps) {
  return (
    <AutoSubmitSelect
      formId={formId}
      name="pageSize"
      label="Records per page:"
      value={value}
      options={PAGE_SIZE_OPTIONS}
    />
  );
}
