import { cx } from "@/lib/utils/cx";

const pad = (n: number) => String(n).padStart(2, "0");

interface StepMetaProps {
  step: number;
  total: number;
  /** in place of "Step 0n / 0n" once the form is sent or not ("Sent", "Not sent") */
  status?: string;
  /** the status in lime (sent) */
  done?: boolean;
}

/** "Step 01 / 03" (or the outcome) and the three progress bars, lit up to this step. */
export function StepMeta({ step, total, status, done }: StepMetaProps) {
  return (
    <div className="cform__meta">
      <p className={cx("cform__count", done && "cform__count--done")}>{status ?? `Step ${pad(step)} / ${pad(total)}`}</p>
      <div className="cform__bars" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <i key={i} className={i < step ? "is-on" : undefined}></i>
        ))}
      </div>
    </div>
  );
}
