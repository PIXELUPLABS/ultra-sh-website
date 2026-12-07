import { site } from "@/config/site";
import { FORM_STEPS } from "../../data/contact-form";
import { FormSent } from "./form-sent";
import { FormStep } from "./form-step";

/**
 * The contact form: three steps in one <form>, shown one at a time (effects/form). It sends by opening
 * the visitor's email app with the message filled in (the site is static, with no server to post to).
 */
export function ContactForm() {
  return (
    <form className="cform" id="contact-form" data-contact-form="" data-to={site.contactEmail} noValidate>
      {FORM_STEPS.map((step, i) => (
        <FormStep key={step.title} step={step} index={i} total={FORM_STEPS.length} />
      ))}
      <FormSent total={FORM_STEPS.length} />
    </form>
  );
}
