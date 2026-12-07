export const FEATURES_COPY = {
  eyebrow: "Features",
  text: "Agents spend most of their time waiting: for a model, a review or the next task. On Ultra.sh an idle sandbox pauses with everything in memory, and costs only its disk until the agent needs it again.",
  note: "Not supported yet: managed secrets, webhooks, file access to volumes without a running sandbox, and the MCP gateway. Model and API costs stay with your model provider.",
  coming: "Coming",
} as const;

export interface Feature {
  label: string;
  title: string;
  text: string;
  /** drawn a shade darker in the design */
  strong?: boolean;
}

export const FEATURES: Feature[] = [
  { label: "Isolation", title: "One microVM per sandbox.", text: "Every sandbox is a Firecracker microVM with its own kernel and file system. One agent’s work stays in its own machine." },
  { label: "Pause and resume", title: "Memory included.", text: "Pause mid-task with memory and running processes kept, and resume exactly where it left off. A paused sandbox costs only its disk.", strong: true },
  { label: "Dashboard", title: "Watch it work.", text: "A web terminal, file browser, logs and usage graphs for every sandbox." },
  { label: "SDK", title: "Keep the SDK you already use.", text: "Point your agents at Ultra.sh with two settings, the domain and your API key, and rebuild your templates once." },
  { label: "Teams and API keys", title: "Built for teams.", text: "Owner, Developer, Billing and Viewer roles. API keys you see once and revoke any time. Two-factor and passkeys." },
  { label: "Support", title: "A person, not a bot.", text: "Open a ticket from the dashboard any time. Our team is on duty 24/7." },
];

export const COMING_SOON = [
  { title: "Forking", text: "To try several fixes at once." },
  { title: "Snapshots", text: "To start from a known state." },
  { title: "CI runners", text: "For builds that start warm." },
];
