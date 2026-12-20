/* The contact form's three steps and the two outcomes, word for word from the Figma design: step 1 is the
   contact page's frame, steps 2–3, Sent and Submission error are the "State" frames (2435:774). */

export interface FormField {
  name: string;
  label: string;
  /** chips: a row of options to tick (one or more); consent: the terms checkbox */
  type: "text" | "email" | "tel" | "select" | "textarea" | "chips" | "consent";
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
  /** select and chip options */
  options?: string[];
  /** spans both columns */
  wide?: boolean;
  /** under the chips, always shown */
  helper?: string;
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

/** the hero head's text, beside the headline (the page's own description line) */
export const HERO_COPY = {
  text: "Tell us who you are and what you’re running, or find the city nearest your users.",
};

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
    title: "Profile and plans",
    text: "Who you are and which plans you are looking at.",
    next: "Next step",
    fields: [
      {
        // the design shows the closed select only; these options are ours (see build-reports/contact.md)
        name: "profile", label: "Profile", type: "select", placeholder: "Select an option", required: true, wide: true,
        options: ["Solo developer", "Startup", "Company or enterprise", "Agency or consultancy", "Research or education"],
        error: "Select your profile",
      },
      {
        name: "plans", label: "Plans", type: "chips", required: true, wide: true, options: ["Starter", "Essentials", "Pro"],
        helper: "Select at least one option", error: "Select at least one plan",
      },
    ],
  },
  {
    title: "Your message",
    text: "Anything that helps us answer properly.",
    next: "Send message",
    fields: [
      {
        name: "message", label: "Tell us what your agents run, how many sandboxes you need at once and where you are moving from",
        type: "textarea", placeholder: "Write a message", required: true, wide: true, error: "Write a short message",
      },
      { name: "consent", label: "Terms", type: "consent", required: true, wide: true, error: "Accept the terms to send your message" },
    ],
  },
];

/** The two outcomes of sending, in place of the steps. */
export const FORM_SENT = {
  status: "Sent",
  title: "Message sent",
  text: "Thanks for writing. Someone who runs the platform will reply to the email you gave us.",
  note: "We will reply to the email you gave us",
  home: "Back to home",
} as const;

export const FORM_ERROR = {
  status: "Not sent",
  title: "Submission error",
  text: "Something went wrong and your message was not sent. Please try again in a moment.",
  note: "Your message was not sent",
  back: "Back",
  retry: "Try again",
} as const;

export const FORM_ASIDE = {
  text: "Already running sandboxes? Open a ticket from the dashboard and someone who runs the platform answers.",
  link: { label: "Open a ticket", href: "mailto:hello@ultra.sh?subject=Support%20ticket" },
} as const;
