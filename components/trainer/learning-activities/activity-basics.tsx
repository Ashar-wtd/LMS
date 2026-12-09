import { FilledField, filledControlClass } from "@/components/ui/filled-field";

/** The three things every learning activity starts from. "" means "not chosen yet". */
export interface ActivityBasicsValue {
  primaryMethod: string;
  date: string;
  title: string;
}

interface ActivityBasicsProps {
  value: ActivityBasicsValue;
  onChange: (value: ActivityBasicsValue) => void;
  /** Methods offered as the primary method. */
  methodOptions: string[];
}

/** "Primary Method", "Date" and "Title" in a row of grey boxes. */
export function ActivityBasics({
  value,
  onChange,
  methodOptions,
}: ActivityBasicsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[14rem_14rem_1fr]">
      <FilledField label="Primary Method:">
        <select
          value={value.primaryMethod}
          onChange={(event) =>
            onChange({ ...value, primaryMethod: event.target.value })
          }
          className={filledControlClass}
        >
          <option value="">Select a method</option>
          {methodOptions.map((method) => (
            <option key={method}>{method}</option>
          ))}
        </select>
      </FilledField>
      <FilledField label="Date">
        <input
          type="date"
          value={value.date}
          onChange={(event) => onChange({ ...value, date: event.target.value })}
          className={filledControlClass}
        />
      </FilledField>
      <FilledField label="Title" className="sm:col-span-2 lg:col-span-1">
        <input
          type="text"
          value={value.title}
          onChange={(event) =>
            onChange({ ...value, title: event.target.value })
          }
          placeholder="Text"
          className={filledControlClass}
        />
      </FilledField>
    </div>
  );
}
