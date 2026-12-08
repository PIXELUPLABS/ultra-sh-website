import type { FormField } from "../data/contact-form";

/** A field's answer: its text, or for chips the ticked options, for the consent box "yes" or "". */
export type FormValues = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Whether a field's value is acceptable: present when required, and a plausible address for email. */
export function isValid(field: FormField, value: string): boolean {
  const v = value.trim();
  if (field.required && !v) return false;
  if (field.type === "email" && v && !EMAIL.test(v)) return false;
  return true;
}

/** The answers in step order, as label / value pairs, leaving out empty optional ones and the consent box. */
export function summary(fields: FormField[], values: FormValues): { label: string; value: string }[] {
  return fields
    .filter((f) => f.type !== "consent")
    .map((f) => ({ label: f.type === "textarea" ? "Message" : f.label, value: (values[f.name] ?? "").trim() }))
    .filter((r) => r.value);
}

/** The message's subject line: "Contact: name (company)". */
export function subject(values: FormValues): string {
  const name = (values.name ?? "").trim();
  const company = (values.company ?? "").trim();
  return `Contact: ${name}${company ? ` (${company})` : ""}`;
}

/** A mailto: link that opens the visitor's email app with the message written out. */
export function mailtoLink(to: string, fields: FormField[], values: FormValues): string {
  const body = summary(fields, values)
    .map((r) => `${r.label}: ${r.value}`)
    .join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject(values))}&body=${encodeURIComponent(body)}`;
}
