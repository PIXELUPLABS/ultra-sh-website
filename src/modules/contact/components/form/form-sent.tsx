import { ScrambleButton } from "@/components/ui/scramble-button";
import { FORM_SENT } from "../../data/contact-form";
import { StepMeta } from "./step-meta";

/** Replaces the steps once the message has been handed to the email app. */
export function FormSent({ total }: { total: number }) {
  return (
    <div className="cform__panel cform__sent" data-form-sent="" role="status" hidden>
      <div className="cform__head">
        <StepMeta step={total} total={total} />
        <h2 className="cform__title" tabIndex={-1}>
          {FORM_SENT.title}
        </h2>
        <p className="cform__text">
          {FORM_SENT.text} <span className="cform__email" data-sent-email=""></span>.
        </p>
      </div>
      <div className="cform__foot cform__foot--end">
        <ScrambleButton variant="light" label={FORM_SENT.again} data-form-reset="" />
      </div>
    </div>
  );
}
