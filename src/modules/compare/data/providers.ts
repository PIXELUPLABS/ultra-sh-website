export const PROVIDERS_COPY = {
  eyebrow: "One by one",
  text: "Detailed comparisons with the providers people ask us about most.",
  label: "Agent sandboxes",
  missing: "Missing a provider? Open a ticket and we'll add it to the list.",
} as const;

export interface ProviderLink {
  title: string;
  text: string;
  /** its comparison page */
  href: string;
}

/* Only E2B has a comparison page so far: until the others have theirs, every card opens it (swap each href
   when its page exists). */
export const PROVIDER_LINKS: ProviderLink[] = [
  { title: "Ultra vs boat", text: "Agent VMs from $0.018 an hour", href: "/compare/e2b" },
  { title: "Ultra vs E2B", text: "MicroVM sandboxes for AI agents", href: "/compare/e2b" },
  { title: "Ultra vs Daytona", text: "Sandboxes on a shared kernel", href: "/compare/e2b" },
  { title: "Ultra vs Modal", text: "Serverless sandboxes on gVisor", href: "/compare/e2b" },
  { title: "Ultra vs Vercel Sandbox", text: "MicroVMs billed for active CPU", href: "/compare/e2b" },
  { title: "Ultra vs Blaxel", text: "MicroVMs billed for active time", href: "/compare/e2b" },
  { title: "Ultra vs Runloop", text: "Devboxes for coding agents", href: "/compare/e2b" },
  { title: "Ultra vs Cloudflare Containers", text: "Containers billed for active CPU", href: "/compare/e2b" },
  { title: "Ultra vs Fly.io Sprites", text: "VMs billed for active CPU and RAM", href: "/compare/e2b" },
];
