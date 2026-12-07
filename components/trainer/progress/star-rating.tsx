import { Star } from "lucide-react";
import { MAX_SCORE } from "@/config/progress";
import { cn } from "@/lib/cn";

const SCORES = Array.from({ length: MAX_SCORE }, (_, index) => index + 1);

interface StarRatingProps {
  /** What is being scored, read out with each star. */
  label: string;
  /** Keeps this row's stars apart from every other row's. */
  name: string;
  /** 0 is "not scored". Otherwise 1 to the highest score. */
  value: number;
  /** Leave out to show the score without letting it be changed. */
  onChange?: (value: number) => void;
}

/**
 * A row of ten stars for giving a score. The stars are radio buttons, so the
 * arrow keys move between scores. Choosing the current score again clears it.
 */
export function StarRating({ label, name, value, onChange }: StarRatingProps) {
  return (
    <fieldset disabled={!onChange} className="flex gap-0.5">
      <legend className="sr-only">Score for {label}</legend>
      {SCORES.map((score) => (
        <label key={score} className={cn(onChange && "cursor-pointer")}>
          <input
            type="radio"
            name={name}
            checked={value === score}
            onChange={() => onChange?.(score)}
            // A radio button cannot be unticked, so a second click is caught here.
            onClick={() => value === score && onChange?.(0)}
            className="peer sr-only"
          />
          <span className="sr-only">{score}</span>
          <span
            aria-hidden="true"
            className={cn(
              "flex size-5 items-center justify-center text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-1 peer-focus-visible:outline-neutral-900",
              score <= value ? "bg-emerald-500" : "bg-neutral-300",
            )}
          >
            <Star className="size-3.5 fill-current" />
          </span>
        </label>
      ))}
    </fieldset>
  );
}
