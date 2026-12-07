import type { FormField } from "../data/contact-form";

export type FormValues = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Whether a field's value is acceptable: present when required, and a plausible address for email. */
export function isValid(field: FormField, value: string): boolean {
  const v = value.trim();
  if (field.required && !v) return false;
  if (field.type === "email" && v && !EMAIL.test(v)) return false;
  return true;
}

/** The answers in step order, as label / value pairs, leaving out empty optional ones. */
export function summary(fields: FormField[], values: FormValues): { label: string; value: string }[] {
  return fields.map((f) => ({ label: f.label, value: (values[f.name] ?? "").trim() })).filter((r) => r.value);
}

/** A mailto: link that opens the visitor's email app with the message written out. */
export function mailtoLink(to: string, fields: FormField[], values: FormValues): string {
  const name = (values.name ?? "").trim();
  const company = (values.company ?? "").trim();
  const subject = `Contact: ${name}${company ? ` (${company})` : ""}`;
  const body = summary(fields, values)
    .map((r) => `${r.label}: ${r.value}`)
    .join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
