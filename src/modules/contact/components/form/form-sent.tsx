import { ScrambleButton } from "@/components/ui/scramble-button";
import { route } from "@/lib/utils/route";
import { FORM_ERROR, FORM_SENT } from "../../data/contact-form";
import { StepMeta } from "./step-meta";

/** Shown in place of the steps once the message has gone. */
export function FormSent({ total }: { total: number }) {
  return (
    <div className="cform__panel cform__panel--end" data-form-sent="" role="status" hidden>
      <div className="cform__head">
        <StepMeta step={total} total={total} status={FORM_SENT.status} done />
      </div>
      <div className="cform__main">
        <div className="cform__outcome">
          <h2 className="cform__title" tabIndex={-1}>
            {FORM_SENT.title}
          </h2>
          <p className="cform__text">{FORM_SENT.text}</p>
        </div>
        <div className="cform__foot">
          <p className="cform__note">{FORM_SENT.note}</p>
          <div className="cform__btns">
            <ScrambleButton variant="light" label={FORM_SENT.home} href={route("/")} className="cform__next" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Shown in place of the steps when the message couldn't be sent: back to the message, or send again. */
export function FormError({ total }: { total: number }) {
  return (
    <div className="cform__panel cform__panel--end" data-form-error="" role="alert" hidden>
      <div className="cform__head">
        <StepMeta step={total} total={total} status={FORM_ERROR.status} />
      </div>
      <div className="cform__main">
        <div className="cform__outcome">
          <h2 className="cform__title" tabIndex={-1}>
            {FORM_ERROR.title}
          </h2>
          <p className="cform__text">{FORM_ERROR.text}</p>
        </div>
        <div className="cform__foot">
          <p className="cform__note">{FORM_ERROR.note}</p>
          <div className="cform__btns">
            <ScrambleButton variant="light" label={FORM_ERROR.back} className="cform__back" data-form-back="" />
            <ScrambleButton variant="lime" label={FORM_ERROR.retry} className="cform__next" data-form-retry="" />
          </div>
        </div>
      </div>
    </div>
  );
}
