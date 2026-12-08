import { site } from "@/config/site";
import { FORM_STEPS } from "../../data/contact-form";
import { FormError, FormSent } from "./form-sent";
import { FormStep } from "./form-step";

/** Where the form posts its answers (JSON), e.g. a form service's endpoint; set at build time. */
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "";

/**
 * The contact form: three steps in one <form>, shown one at a time, then Sent or Submission error
 * (effects/form). With an endpoint it posts there; without one (the site is static, with no server) it
 * opens the visitor's email app with the message written out.
 */
export function ContactForm() {
  return (
    <form className="cform" id="contact-form" data-contact-form="" data-to={site.contactEmail} data-endpoint={ENDPOINT || undefined} noValidate>
      {FORM_STEPS.map((step, i) => (
        <FormStep key={step.title} step={step} index={i} total={FORM_STEPS.length} />
      ))}
      <FormSent total={FORM_STEPS.length} />
      <FormError total={FORM_STEPS.length} />
    </form>
  );
}
