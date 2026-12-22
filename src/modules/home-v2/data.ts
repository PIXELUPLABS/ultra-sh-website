import type { BenchmarkRowData } from "@/components/sections/benchmark-row";
import { SITE_NAV_LINKS, type Announcement, type SiteLink } from "@/config/site";

/* The home page's copy, word for word from the Figma "LP V2" frame (3549:207, December 2026). */

export const ANNOUNCEMENT: Announcement = {
  text: "Introducing Ultra.sh sandboxes for AI agents and runners for GitHub Actions.",
  link: { label: "Learn more", context: "about Ultra.sh sandboxes and runners", href: "/" },
};

/** this page's nav: Pricing and Docs only, as drawn (the phone menu still lists every page) */
export const NAV_LINKS: SiteLink[] = SITE_NAV_LINKS.filter((l) => l.label !== "Compare");

export const HERO = {
  eyebrow: "Sandboxes for AI agents · Runners for GitHub Actions",
  title: ["Give every agent", "the fastest computer."],
  intro:
    "Ultra.sh runs isolated Firecracker microVM sandboxes for AI agents and runners for GitHub Actions, on servers and a network we own. Works with the E2B SDK. From $0.0151 an hour, billed per second.",
  primary: { label: "Create a sandbox", href: "/pricing" },
  secondary: { label: "See pricing", href: "/pricing" },
  note: "35,000+ active customers on the Ultra network. Hosting since 2011.",
  status: ["Sandbox · running", "2 vCPU · 4 GB · 40 GB"],
} as const;

/** the six proof cards under the hero, two rows of three (icons: public/assets/img/home-v2/proof-*.svg) */
export const PROOFS = [
  { icon: "node", title: "Fastest sandboxes", text: "Top single-core speed on a tier-1 network." },
  { icon: "node-alt", title: "Pause and resume", text: "Memory and running processes kept" },
  { icon: "node", title: "$0.0151 an hour", text: "For 2 vCPU, 4 GB of memory, 40 GB of disk" },
  { icon: "node", title: "Tier-1", text: "Our own servers and network around the world." },
  { icon: "node", title: "35,000+", text: "Active customers. Hosting since 2011." },
  { icon: "node", title: "People, 24/7", text: "Real support around the clock" },
];

export const PERF = {
  title: "Faster sandboxes",
  dim: "Smaller bills",
  text: "Agents spend their day installing packages, running tests and building code. Every second they wait, you pay for. On Ultra.sh, they finish sooner.",
  /** `code`: the label over each point, "01  /  CPU" (its parts decode in one by one; the gaps are CSS) */
  points: [
    { code: ["01", "CPU"], title: "Top single-core speed.", text: "Builds, tests and installs finish sooner." },
    { code: ["02", "Network"], title: "Our own tier-1 network.", text: "In multiple locations around the world, so packages and data arrive fast." },
    { code: ["03", "Hardware"], title: "Servers we run ourselves.", text: "We don’t resell someone else’s cloud. We tune every machine for speed." },
  ],
} as const;

const GREY_FAN = { src: "home/fan-grey-dark.svg", size: 50 };
/** fill width in the design ÷ its track (596px; Ultra's 594px) */
const share = (fill: number, track = 596) => +(fill / track).toFixed(4);

/** the benchmark's rows: each provider's bar and its rank */
export const PERF_ROWS: BenchmarkRowData[] = [
  { name: "Ultra.sh", score: "#1", unit: "", to: share(503.55, 594), fan: { src: "home/fan-lime-dark.svg", size: 99 }, ultra: true },
  ...[393, 346, 310, 280, 244, 215, 179].map((fill, i) => ({
    name: `Provider ${"ABCDEFG"[i]}`,
    score: `#${i + 2}`,
    unit: "",
    to: share(fill),
    fan: GREY_FAN,
  })),
];

export const FEATURES = {
  title: "Everything an agent",
  dim: "needs in a sandbox",
  text: "Drop-in for the E2B SDK. Change two settings: the domain and the API key.",
  learnMore: { label: "Learn more", href: "/#hero" },
  coming: "Coming",
  /** the design opens on Pause and resume */
  active: 1,
} as const;

/** The feature list (left) and the panel each one opens (right). Figma draws the Pause and resume panel only; the
    other panels' titles and texts are the ones the page already had, and Terminal sign-up's is a placeholder in the
    same voice until its copy is final. */
export const FEATURE_ITEMS = [
  { icon: "isolation", label: "Isolation", title: "One microVM per sandbox.", text: "Every sandbox is a Firecracker microVM with its own kernel and file system. One agent’s work stays in its own machine." },
  { icon: "pause", label: "Pause and resume", title: "Picks up where it left off.", text: "Pause mid-task with memory and processes kept. A paused sandbox costs only its disk." },
  { icon: "terminal", label: "Terminal sign-up", title: "Sign up from your terminal.", text: "Install Ultra.sh and create your account from the command line." },
  { icon: "dashboard", label: "Dashboard", title: "Watch it work.", text: "A web terminal, file browser, logs and usage graphs for every sandbox." },
  { icon: "teams", label: "Teams", title: "Built for teams.", text: "Owner, Developer, Billing and Viewer roles. API keys you see once and revoke any time. Two-factor and passkeys." },
  { icon: "support", label: "Support", title: "A person, not a bot.", text: "Open a ticket from the dashboard any time. Our team is on duty 24/7." },
];

export const COMING_SOON = [
  { icon: "forking", title: "Forking" },
  { icon: "snapshots", title: "Snapshots" },
];

/** the GitHub Actions row under the features; there is no runners page yet, so its button goes to the contact page */
export const RUNNERS = {
  eyebrow: "GitHub Actions",
  title: "Runners for GitHub Actions.",
  text: "A drop-in replacement for GitHub-hosted runners.",
  cta: { label: "See GitHub Actions runners", href: "/contact" },
} as const;

export const COMPARE = {
  title: "A tenth of the median",
  dim: "price, Billed per second",
  text: "No setup fees and no scalability tax. A thousand sandboxes cost the same per hour as one.",
  eyebrow: "Price comparison",
  spec: "2 vCPU and 4 GB of memory",
  /** the switch: what the figure beside the table reads per hour, and for a month running 24/7 (the monthly figures are
      the table's own: $11, and the median of its other eight) */
  views: [
    { label: "Per hour", title: "Ultra.sh, per hour", figure: "$0.0151", per: "an hour", text: "For 2 vCPU and 4 GB of memory. The other eight providers charge a median of $0.173.", median: "$0.173 · 11×" },
    { label: "Running 24/7 for a month", title: "Ultra.sh, 24/7 for a month", figure: "$11", per: "a month", text: "For 2 vCPU and 4 GB of memory. The other eight providers charge a median of $126.", median: "$126 · 11×" },
  ],
  medianLabel: "Median of the other eight",
  columns: ["Provider", "Per hour", "Running 24/7 for a month", "Compared with Ultra.sh"],
  checkedLabel: "How we checked",
  checkedNote:
    "Public list prices in USD, checked on 23 November 2026 on each provider’s pricing page. Plan fees, credits and taxes excluded. Cloudflare and Vercel shown at full CPU use. Monthly figures assume 730 hours.",
} as const;

/** `bar`: the bar's length in px of its 398px track, as drawn */
export const PRICE_ROWS = [
  { name: "Ultra.sh", hourly: "$0.0151", monthly: "$11", bar: 18, times: "1×", ultra: true },
  { name: "boat", hourly: "$0.018", monthly: "$13", bar: 21, times: "1.2×" },
  { name: "E2B", hourly: "$0.166", monthly: "$121", bar: 194, times: "11×" },
  { name: "Daytona", hourly: "$0.166", monthly: "$121", bar: 194, times: "11×" },
  { name: "Blaxel", hourly: "$0.166", monthly: "$121", bar: 194, times: "11×" },
  { name: "Cloudflare Containers", hourly: "$0.180", monthly: "$131", bar: 210, times: "12×" },
  { name: "Modal", hourly: "$0.238", monthly: "$174", bar: 278, times: "16×" },
  { name: "Runloop", hourly: "$0.317", monthly: "$231", bar: 370, times: "21×" },
  { name: "Vercel Sandbox", hourly: "$0.341", monthly: "$249", bar: 398, times: "23×" },
];

export const BILLING = {
  eyebrow: "How billing works",
  points: [
    { icon: "clock", text: "Per second while a sandbox runs, with a 60-second minimum per start." },
    { icon: "pause", text: "A paused sandbox costs only its disk: $0.15 per GB a month." },
    { icon: "card", text: "Top up by card from $5. Your first payment has a 7-day money-back guarantee." },
  ],
} as const;

export const PLANS = {
  eyebrow: "Plans",
  text: "Plans set how many sandboxes run at once. The fee comes back as usage each month.",
  note: "Included usage resets each month.",
  per: "per month",
  atOnce: "at once",
  /** in order: each plan's meter fills one more of its six segments than the last's */
  items: [
    { name: "Starter", price: "$0", sandboxes: "10" },
    { name: "Essentials", price: "$20", sandboxes: "100", featured: true },
    { name: "Pro", price: "$100", sandboxes: "200" },
    { name: "Pro", price: "$250", sandboxes: "500" },
    { name: "Pro", price: "$500", sandboxes: "1,000" },
    { name: "Pro", price: "$2,000", sandboxes: "2,000" },
  ],
} as const;

export const CLOSE = {
  text: "Start on Starter for $0 a month. Top up from $5.",
  primary: { label: "Create a sandbox", href: "/pricing" },
  secondary: { label: "Talk to us", href: "/contact" },
} as const;

/** the footer's button and its two link columns (Figma 3213:19520) */
export const FOOTER_CTA: SiteLink = { label: "Talk to us", href: "/contact" };
export const FOOTER_COLUMNS: SiteLink[][] = [
  [
    { label: "Pricing/", href: "/pricing" },
    { label: "Company/", href: "/company" },
    { label: "Docs/", href: "/#why" },
  ],
  [
    { label: "Compare/", href: "/compare" },
    { label: "Blog/", href: "/blog" },
    { label: "Contact/", href: "/contact" },
  ],
];
