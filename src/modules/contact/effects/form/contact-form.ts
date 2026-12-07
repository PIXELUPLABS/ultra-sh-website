import type { EffectScope } from "@/lib/effects/effect-scope";
import { FORM_STEPS, type FormField } from "../../data/contact-form";
import { isValid, mailtoLink, summary, type FormValues } from "../../lib/contact-message";

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/**
 * The three-step form: Next checks the step's required fields (an error line under each one that
 * isn't right, focus on the first), Back returns, the last step lists the answers, and Send opens the
 * visitor's email app with the message written out, then shows a confirmation in the form's place.
 */
export function initContactForm(scope: EffectScope): void {
  const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
  if (!form) return;
  const panels = [...form.querySelectorAll<HTMLElement>("[data-step]")];
  const sent = form.querySelector<HTMLElement>("[data-form-sent]");
  const review = form.querySelector<HTMLElement>("[data-review]");
  const sentEmail = form.querySelector<HTMLElement>("[data-sent-email]");
  const allFields = FORM_STEPS.flatMap((s) => s.fields);
  const last = panels.length - 1;
  let current = 0;

  const control = (f: FormField) => form.elements.namedItem(f.name) as Control | null;
  const values = (): FormValues => Object.fromEntries(allFields.map((f) => [f.name, control(f)?.value ?? ""]));

  const setError = (f: FormField, on: boolean) => {
    const wrap = form.querySelector<HTMLElement>(`[data-field="${f.name}"]`);
    const help = wrap?.querySelector<HTMLElement>(".cfield__help");
    wrap?.classList.toggle("is-invalid", on);
    if (help) help.hidden = !on;
    control(f)?.setAttribute("aria-invalid", String(on));
  };

  const show = (panel: HTMLElement | null, focus: boolean) => {
    [...panels, sent].forEach((p) => p && (p.hidden = p !== panel));
    if (focus) panel?.querySelector<HTMLElement>(".cform__title")?.focus({ preventScroll: true });
  };

  const fillReview = () => {
    if (!review) return;
    review.replaceChildren(
      ...summary(allFields, values()).map(({ label, value }) => {
        const row = document.createElement("div");
        row.className = "cform__review-row";
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = label;
        dd.textContent = value;
        row.append(dt, dd);
        return row;
      }),
    );
  };

  const goTo = (i: number, focus = true) => {
    current = Math.max(0, Math.min(last, i));
    if (current === last) fillReview();
    show(panels[current], focus);
  };

  /** true when every field of the step is right; otherwise marks them and focuses the first */
  const checkStep = (i: number): boolean => {
    let first: Control | null = null;
    for (const f of FORM_STEPS[i].fields) {
      const el = control(f);
      const ok = isValid(f, el?.value ?? "");
      setError(f, !ok);
      if (!ok && !first) first = el;
    }
    first?.focus();
    return !first;
  };

  const send = () => {
    const v = values();
    if (sentEmail) sentEmail.textContent = v.email.trim();
    window.location.href = mailtoLink(form.dataset.to ?? "", allFields, v);
    show(sent, true);
  };

  form.querySelectorAll<HTMLButtonElement>("[data-form-next]").forEach((b) =>
    scope.on(b, "click", (e) => {
      if (b.type === "submit") return; // the last step's button submits the form (below)
      e.preventDefault();
      if (checkStep(current)) goTo(current + 1);
    }),
  );
  form.querySelectorAll<HTMLButtonElement>("[data-form-back]").forEach((b) => scope.on(b, "click", () => goTo(current - 1)));
  // Enter in a field submits the form: before the last step that means Next
  scope.on(form, "submit", (e) => {
    e.preventDefault();
    if (current < last) {
      if (checkStep(current)) goTo(current + 1);
      return;
    }
    send(); // the earlier steps were checked on the way here
  });
  // an error clears as soon as the field is right
  scope.on(form, "input", (e) => {
    const name = (e.target as Control).name;
    const f = allFields.find((x) => x.name === name);
    if (f && form.querySelector(`[data-field="${name}"].is-invalid`) && isValid(f, (e.target as Control).value)) setError(f, false);
  });
  form.querySelectorAll<HTMLElement>("[data-form-reset]").forEach((b) =>
    scope.on(b, "click", () => {
      form.reset();
      allFields.forEach((f) => setError(f, false));
      goTo(0);
    }),
  );

  scope.add(() => {
    allFields.forEach((f) => setError(f, false));
    review?.replaceChildren();
    goTo(0, false);
  });
}
