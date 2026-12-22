import { ScrambleButton } from "@/components/ui/scramble-button";
import type { FormStep as Step } from "../../data/contact-form";
import { FormField } from "./form-field";
import { StepMeta } from "./step-meta";

interface FormStepProps {
  step: Step;
  index: number;
  total: number;
}

/** One step of the form: its fields and its buttons (Back from the second step on), with its number and heading in the
    column beside them (first in the markup, so they are read first and lead when stacked). */
export function FormStep({ step, index, total }: FormStepProps) {
  const last = index === total - 1;
  const titleId = `cform-step-${index + 1}`;
  return (
    <div className="cform__panel" role="group" aria-labelledby={titleId} data-step={index} hidden={index > 0}>
      <div className="cform__head">
        <StepMeta step={index + 1} total={total} />
        <h2 className="cform__title" id={titleId} tabIndex={-1}>
          {step.title}
        </h2>
        <p className="cform__text">{step.text}</p>
      </div>
      <div className="cform__main">
        <div className="cform__fields">
          {step.fields.map((f) => (
            <FormField key={f.name} field={f} />
          ))}
        </div>
        <div className="cform__foot">
          {step.fields.some((f) => f.required) && <p className="cform__note">* Required</p>}
          <div className="cform__btns">
            {index > 0 && <ScrambleButton variant="light" label="Back" className="cform__back" data-form-back="" />}
            <ScrambleButton variant="lime" type={last ? "submit" : "button"} label={step.next} className="cform__next" data-form-next="" />
          </div>
        </div>
      </div>
    </div>
  );
}
