import type { EffectScope } from "@/lib/effects/effect-scope";
import { FORM_STEPS, type FormField } from "../../data/contact-form";
import { isValid, mailtoLink, subject, summary, type FormValues } from "../../lib/contact-message";

/**
 * The three-step form: Next checks the step's required fields (an error line under each one that isn't
 * right, focus on the first), Back returns, and Send message sends it: posted to the form's endpoint when
 * it has one (Sent, or Submission error if that fails, with Back to the message and Try again), otherwise
 * handed to the visitor's email app (Sent).
 */
export function initContactForm(scope: EffectScope): void {
  const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
  if (!form) return;
  const panels = [...form.querySelectorAll<HTMLElement>("[data-step]")];
  const sent = form.querySelector<HTMLElement>("[data-form-sent]");
  const failed = form.querySelector<HTMLElement>("[data-form-error]");
  const allFields = FORM_STEPS.flatMap((s) => s.fields);
  const last = panels.length - 1;
  let current = 0;
  let sending = false;

  const boxes = (f: FormField) => [...form.querySelectorAll<HTMLInputElement>(`input[name="${f.name}"]`)];
  const valueOf = (f: FormField): string => {
    if (f.type === "chips") return boxes(f).filter((b) => b.checked).map((b) => b.value).join(", ");
    if (f.type === "consent") return boxes(f)[0]?.checked ? "yes" : "";
    return (form.elements.namedItem(f.name) as HTMLInputElement | null)?.value ?? "";
  };
  /** what focus goes to when the field isn't right */
  const focusable = (f: FormField) => (f.type === "chips" || f.type === "consent" ? boxes(f)[0] : (form.elements.namedItem(f.name) as HTMLElement | null));
  const values = (): FormValues => Object.fromEntries(allFields.map((f) => [f.name, valueOf(f)]));

  const setError = (f: FormField, on: boolean) => {
    const wrap = form.querySelector<HTMLElement>(`[data-field="${f.name}"]`);
    const help = wrap?.querySelector<HTMLElement>(".cfield__help");
    wrap?.classList.toggle("is-invalid", on);
    if (help) help.hidden = !on;
    const targets = f.type === "chips" ? [wrap] : f.type === "consent" ? boxes(f) : [form.elements.namedItem(f.name) as HTMLElement | null];
    targets.forEach((t) => t?.setAttribute("aria-invalid", String(on)));
  };

  const show = (panel: HTMLElement | null, focus: boolean) => {
    [...panels, sent, failed].forEach((p) => p && (p.hidden = p !== panel));
    if (focus) panel?.querySelector<HTMLElement>(".cform__title")?.focus({ preventScroll: true });
  };

  const goTo = (i: number, focus = true) => {
    current = Math.max(0, Math.min(last, i));
    show(panels[current], focus);
  };

  /** true when every field of the step is right; otherwise marks them and focuses the first */
  const checkStep = (i: number): boolean => {
    let first: HTMLElement | null = null;
    for (const f of FORM_STEPS[i].fields) {
      const ok = isValid(f, valueOf(f));
      setError(f, !ok);
      if (!ok && !first) first = focusable(f);
    }
    first?.focus();
    return !first;
  };

  const setSending = (on: boolean) => {
    sending = on;
    form.querySelectorAll<HTMLButtonElement>("[data-form-next][type=submit], [data-form-retry]").forEach((b) => {
      b.toggleAttribute("aria-busy", on);
      b.disabled = on;
    });
  };

  const send = async () => {
    if (sending) return;
    const v = values();
    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      window.location.href = mailtoLink(form.dataset.to ?? "", allFields, v);
      show(sent, true);
      return;
    }
    setSending(true);
    let ok = false;
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ subject: subject(v), ...Object.fromEntries(summary(allFields, v).map((r) => [r.label, r.value])), email: v.email }),
      });
      ok = res.ok;
    } catch {
      ok = false;
    }
    if (scope.disposed) return;
    setSending(false);
    show(ok ? sent : failed, true);
  };

  form.querySelectorAll<HTMLButtonElement>("[data-form-next]").forEach((b) =>
    scope.on(b, "click", (e) => {
      if (b.type === "submit") return; // the last step's button submits the form (below)
      e.preventDefault();
      if (checkStep(current)) goTo(current + 1);
    }),
  );
  // Back: the step before; from Submission error, the message (current is still the last step)
  form.querySelectorAll<HTMLButtonElement>("[data-form-back]").forEach((b) =>
    scope.on(b, "click", () => goTo(failed && !failed.hidden ? current : current - 1)),
  );
  form.querySelectorAll<HTMLButtonElement>("[data-form-retry]").forEach((b) => scope.on(b, "click", () => void send()));
  // Enter in a field submits the form: before the last step that means Next
  scope.on(form, "submit", (e) => {
    e.preventDefault();
    if (!checkStep(current)) return;
    if (current < last) goTo(current + 1);
    else void send();
  });
  // an error clears as soon as the field is right
  const recheck = (e: Event) => {
    const name = (e.target as HTMLInputElement).name;
    const f = allFields.find((x) => x.name === name);
    if (f && form.querySelector(`[data-field="${name}"].is-invalid`) && isValid(f, valueOf(f))) setError(f, false);
  };
  scope.on(form, "input", recheck);
  scope.on(form, "change", recheck);

  scope.add(() => {
    allFields.forEach((f) => setError(f, false));
    setSending(false);
    goTo(0, false);
  });
}
