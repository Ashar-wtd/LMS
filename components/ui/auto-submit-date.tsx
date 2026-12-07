"use client";

interface AutoSubmitDateProps {
  /** `id` of the form this date belongs to. Picking a date submits that form. */
  formId: string;
  /** Query parameter the date is sent as. */
  name: string;
  label: string;
  /** ISO date, "YYYY-MM-DD", or "" for none. */
  value: string;
}

/** Small labelled date box that submits its form as soon as a date is picked. */
export function AutoSubmitDate({
  formId,
  name,
  label,
  value,
}: AutoSubmitDateProps) {
  const id = `${formId}-${name}`;

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="text-xs text-neutral-900">
        {label}
      </label>
      <input
        id={id}
        name={name}
        form={formId}
        type="date"
        defaultValue={value}
        onChange={(event) => {
          // While a year is being typed the box briefly holds years like 0002.
          const isFinished =
            !event.target.value || event.target.value >= "1900";
          if (isFinished) event.currentTarget.form?.requestSubmit();
        }}
        className="h-7 rounded-md border border-neutral-200 bg-white px-2 text-xs text-neutral-900 outline-none focus:border-neutral-900"
      />
    </div>
  );
}
