import { useId } from "react";
import { UserRound } from "lucide-react";
import type { FormSignature } from "@/types/learner-forms";

interface SignatureFieldProps {
  signature: FormSignature;
  /** Field name the tick is submitted as. */
  name?: string;
  /** Use these two together to control the tick from a parent component. */
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

/** "2025-03-03" becomes "2025/03/03", as the design shows it. */
function formatSignatureDate(iso: string): string {
  return iso.replaceAll("-", "/");
}

/** Grey signature box: a tick box with the declaration, and who signs and when. */
export function SignatureField({
  signature,
  name = "signed",
  checked,
  onChange,
}: SignatureFieldProps) {
  const statementId = useId();

  return (
    <div className="flex flex-wrap items-start justify-between gap-4 rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2.5">
      <div>
        <label className="flex items-center gap-2 text-sm text-neutral-900">
          <input
            type="checkbox"
            name={name}
            checked={checked}
            onChange={onChange && ((event) => onChange(event.target.checked))}
            aria-describedby={statementId}
            className="size-4 accent-neutral-900"
          />
          Signature
        </label>
        <p id={statementId} className="mt-1.5 text-xs text-neutral-500">
          I agree that the information provided here is an accurate account of
          what has taken place.
        </p>
      </div>

      <div className="text-right">
        <p className="flex items-center justify-end gap-1.5 text-xs font-medium text-neutral-900">
          <UserRound className="size-3.5" aria-hidden="true" />
          {signature.signerName} ({signature.signerRole})
        </p>
        <p className="mt-1.5 text-xs text-neutral-500">
          {formatSignatureDate(signature.date)}
        </p>
      </div>
    </div>
  );
}
