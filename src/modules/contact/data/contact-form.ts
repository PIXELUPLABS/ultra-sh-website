/* The contact form's three steps. Step 1 is the Figma design word for word; steps 2 and 3 are not in
   the design and follow it (same field, heading and button styles): see build-reports/contact.md. */

export interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
  /** select options; the first is the default */
  options?: string[];
  /** spans both columns */
  wide?: boolean;
  /** shown under the field when it's left empty or isn't valid */
  error?: string;
}

export interface FormStep {
  title: string;
  text: string;
  fields: FormField[];
  /** the main button's label */
  next: string;
}

export const FORM_STEPS: FormStep[] = [
  {
    title: "Your details",
    text: "Who you are and where we can reply.",
    next: "Next step",
    fields: [
      { name: "name", label: "Full name", type: "text", placeholder: "Enter your name", required: true, autoComplete: "name", error: "Enter your name" },
      { name: "email", label: "Work email", type: "email", placeholder: "you@company.com", required: true, autoComplete: "email", error: "Enter a valid email" },
      { name: "company", label: "Company / team", type: "text", placeholder: "Enter your company", autoComplete: "organization" },
      { name: "phone", label: "Phone", type: "tel", placeholder: "Optional", autoComplete: "tel" },
    ],
  },
  {
    title: "Your project",
    text: "What you’re running and what you need from us.",
    next: "Next step",
    fields: [
      { name: "topic", label: "Topic", type: "select", options: ["Plans and pricing", "Moving to Ultra.sh", "Sandboxes for AI agents", "Something else"] },
      { name: "location", label: "Location", type: "select", options: ["Not sure yet", "Dallas", "Los Angeles", "New York", "Amsterdam", "Singapore"] },
      { name: "message", label: "Message", type: "textarea", placeholder: "Tell us what you’re running", required: true, wide: true, error: "Write a short message" },
    ],
  },
  {
    title: "Review and send",
    text: "Check your details, then send them to a person on our team.",
    next: "Send message",
    fields: [],
  },
];

/** Shown in place of the steps once the message is handed to the visitor's email app. */
export const FORM_SENT = {
  title: "Your message is ready",
  text: "Your email app opened with everything filled in. Send it, and a person replies to",
  again: "Start again",
} as const;

export const FORM_ASIDE = {
  text: "Already running sandboxes? Open a ticket from the dashboard and someone who runs the platform answers.",
  link: { label: "Open a ticket", href: "mailto:hello@ultra.sh?subject=Support%20ticket" },
} as const;
