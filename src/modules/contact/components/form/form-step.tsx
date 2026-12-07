import { ScrambleButton } from "@/components/ui/scramble-button";
import type { FormStep as Step } from "../../data/contact-form";
import { FormField } from "./form-field";
import { StepMeta } from "./step-meta";

interface FormStepProps {
  step: Step;
  index: number;
  total: number;
}

/** One step of the form: its heading, its fields (or, on the last step, the answers to check) and its buttons. */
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
      {last ? (
        <dl className="cform__review" data-review=""></dl>
      ) : (
        <div className="cform__fields">
          {step.fields.map((f) => (
            <FormField key={f.name} field={f} />
          ))}
        </div>
      )}
      <div className="cform__foot">
        <div className="cform__foot-start">
          {index > 0 && (
            <button type="button" className="cform__back" data-form-back="">
              Back
            </button>
          )}
          {step.fields.some((f) => f.required) && <p className="cform__note">* Required</p>}
        </div>
        <ScrambleButton variant="lime" type={last ? "submit" : "button"} label={step.next} className="cform__next" data-form-next="" />
      </div>
    </div>
  );
}
