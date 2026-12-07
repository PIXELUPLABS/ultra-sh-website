const pad = (n: number) => String(n).padStart(2, "0");

/** "Step 01 / 03" and the three progress bars, lit up to this step. */
export function StepMeta({ step, total }: { step: number; total: number }) {
  return (
    <div className="cform__meta">
      <p className="cform__count">
        Step {pad(step)} / {pad(total)}
      </p>
      <div className="cform__bars" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <i key={i} className={i < step ? "is-on" : undefined}></i>
        ))}
      </div>
    </div>
  );
}
