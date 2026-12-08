export const PROVIDERS_COPY = {
  eyebrow: "One by one",
  text: "Detailed comparisons with the providers people ask us about most.",
  label: "Agent sandboxes",
  missing: "Missing a provider? Open a ticket and we'll add it to the list.",
} as const;

export interface ProviderLink {
  title: string;
  text: string;
  /** its comparison page, where there is one */
  href?: string;
}

/* Only E2B has a comparison page so far; the others aren't links yet (see the build report). */
export const PROVIDER_LINKS: ProviderLink[] = [
  { title: "Ultra vs boat", text: "Agent VMs from $0.018 an hour" },
  { title: "Ultra vs E2B", text: "MicroVM sandboxes for AI agents", href: "/compare/e2b" },
  { title: "Ultra vs Daytona", text: "Sandboxes on a shared kernel" },
  { title: "Ultra vs Modal", text: "Serverless sandboxes on gVisor" },
  { title: "Ultra vs Vercel Sandbox", text: "MicroVMs billed for active CPU" },
  { title: "Ultra vs Blaxel", text: "MicroVMs billed for active time" },
  { title: "Ultra vs Runloop", text: "Devboxes for coding agents" },
  { title: "Ultra vs Cloudflare Containers", text: "Containers billed for active CPU" },
  { title: "Ultra vs Fly.io Sprites", text: "VMs billed for active CPU and RAM" },
];
