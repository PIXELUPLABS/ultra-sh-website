import type { BenchmarkRowData } from "@/components/sections/benchmark-row";
import type { SiteLink } from "@/config/site";

/* The home page's copy, word for word from the Figma "LP V2" frame (3213:17521). */

export const HERO = {
  eyebrow: "Sandboxes for AI agents",
  title: ["Give every agent", "the fastest computer."],
  intro:
    "The fastest, most affordable cloud computers your agents can spin up, pause, fork and throw away. Each one is an isolated microVM on servers we own, from $0.0151 an hour, billed per second.",
  primary: { label: "Create a sandbox", href: "/pricing" },
  secondary: { label: "Compare prices", href: "/#compare" },
  status: ["Sandbox · running", "2 vCPU · 4 GB · 40 GB"],
} as const;

/** the six proof cards under the hero, two rows of three, each with its icon in the feature list's hexagon style
    (public/assets/img/home-v2/proof-*.svg) */
export const PROOFS = [
  { icon: "speed", title: "Fastest sandboxes", text: "Top single-core speed on a tier-1 network." },
  { icon: "pause", title: "Pause and resume", text: "Memory and running processes kept" },
  { icon: "price", title: "$0.0151 an hour", text: "For 2 vCPU, 4 GB of memory, 40 GB of disk" },
  { icon: "network", title: "Tier-1", text: "Our own servers and network around the world." },
  { icon: "customers", title: "35,000+", text: "Active customers. Hosting since 2011." },
  { icon: "support", title: "24/7", text: "Real people on duty" },
];

export const PERF = {
  eyebrow: "Performance",
  title: "Fastest sandboxes",
  dim: "for AI agents",
  text: "Ultra.sh runs agent workloads on fast, owned hardware, speeding up builds and tests while lowering costs.",
  /** `code`: the label over each point, "01  /  CPU" (its parts decode in one by one; the gaps are CSS) */
  points: [
    { code: ["01", "CPU"], title: "Top single-core speed.", text: "Builds, tests and installs depend on single-core speed. Our CPUs make every step faster." },
    { code: ["02", "Network"], title: "Our own tier-1 network.", text: "Every location is tier-1 and runs on a network we own, so packages, models and data arrive fast." },
    { code: ["03", "Hardware"], title: "Servers we run ourselves.", text: "We don’t resell someone else’s cloud. We own and optimise our hardware across global locations." },
  ],
} as const;

const GREY_FAN = { src: "home/fan-grey-dark.svg", size: 50 };
/** fill width in the design ÷ its track (596px; Ultra's 594px) */
const share = (fill: number, track = 596) => +(fill / track).toFixed(4);
const row = (name: string, logo: string, price: string, fill: number): BenchmarkRowData => ({ name, logo: `home/providers/${logo}.png`, score: price, unit: "/hr", to: share(fill), fan: GREY_FAN });

/** the benchmark's rows (Figma 3213:9718): each provider's mark and bar and its price an hour */
export const PERF_ROWS: BenchmarkRowData[] = [
  { name: "Ultra.sh", logo: "logo-mark.svg", score: "$0.0151", unit: "/hr", to: share(503.55, 594), fan: { src: "home/fan-lime-dark.svg", size: 99 }, ultra: true },
  row("boat", "boat", "$0.018", 393),
  row("E2B", "e2b", "$0.166", 346),
  row("Daytona", "daytona", "$0.166", 310),
  row("Cloudflare", "cloudflare", "$0.180", 280),
  row("Modal", "modal", "$0.238", 244),
  row("Runloop", "runloop", "$0.317", 215),
  row("Vercel Sandbox", "vercel", "$0.341", 179),
];

export const FEATURES = {
  eyebrow: "Features",
  title: "Everything an agent",
  dim: "needs to do real work",
  text: "Agents spend much of their time waiting. Ultra.sh pauses idle sandboxes with memory intact, charging only for disk until work resumes.",
  learnMore: { label: "Learn more", href: "/#hero" },
  coming: "Coming",
  /** the design opens on Pause and resume */
  active: 1,
} as const;

/** the feature list (left) and the panel each one opens (right); copy beyond Pause and resume from the first home page */
export const FEATURE_ITEMS = [
  { icon: "isolation", label: "Isolation", title: "One microVM per sandbox.", text: "Every sandbox is a Firecracker microVM with its own kernel and file system. One agent’s work stays in its own machine." },
  { icon: "pause", label: "Pause and resume", title: "Memory included.", text: "Pause mid-task with memory and running processes kept, and resume exactly where it left off. A paused sandbox costs only its disk." },
  { icon: "dashboard", label: "Dashboard", title: "Watch it work.", text: "A web terminal, file browser, logs and usage graphs for every sandbox." },
  { icon: "sdk", label: "SDK", title: "Keep the SDK you already use.", text: "Point your agents at Ultra.sh with two settings, the domain and your API key, and rebuild your templates once." },
  { icon: "teams", label: "Teams and API keys", title: "Built for teams.", text: "Owner, Developer, Billing and Viewer roles. API keys you see once and revoke any time. Two-factor and passkeys." },
  { icon: "support", label: "Support", title: "A person, not a bot.", text: "Open a ticket from the dashboard any time. Our team is on duty 24/7." },
];

export const COMING_SOON = [
  { icon: "forking", title: "Forking", text: "To try several fixes at once." },
  { icon: "snapshots", title: "Snapshots", text: "To start from a known state." },
  { icon: "ci", title: "CI runners", text: "For builds that start warm." },
];

export const COMPARE = {
  eyebrow: "Compare",
  title: "The same sandbox,",
  dim: "A tenth of the price",
  text: "All providers offer 2 vCPU and 4 GB sandboxes, but Ultra.sh costs around 90% less than the typical rate.",
  includedLabel: "Included with every sandbox",
  included: [
    "CPU, memory and 40 GB of disk in one price per hour.",
    "No setup fees and no scalability tax.",
    "A thousand sandboxes cost the same per hour as one.",
    "Billed per second. A paused sandbox costs only its disk.",
  ],
  columns: ["Provider", "Per hour", "Per month, 24/7", "Compared with Ultra.sh"],
  checkedLabel: "How we checked",
  checkedLead: "That is before pausing. A paused Ultra.sh sandbox stops compute billing and costs only its disk.",
  checkedNote:
    "USD list prices for 2 vCPU and 4 GB memory, checked on 23 November 2026. Excludes fees, credits and taxes. CPU billing assumes full usage; Blaxel charges by memory. Sizes are normalised (1 GB = 1,024 MB). Ultra.sh includes 40 GB disk. Monthly costs assume 730 hours.",
  cta: { label: "Create a sandbox", href: "/pricing" },
  card: { title: "Ultra.sh, per hour", spec: "2 vCPU · 4 GB", figure: "$0.0151", per: "/ hour", median: "Median of the other seven", medianValue: "$0.166 · 11×" },
} as const;

/** `logo`: the provider's mark (public/assets/img, monochrome, as on the first home page); `bar`: the bar's length in px
    of its 416px track, as drawn */
export const PRICE_ROWS = [
  { name: "Ultra.sh", logo: "logo-mark.svg", hourly: "$0.0151", monthly: "$11", bar: 18, times: "1×", ultra: true },
  { name: "boat", logo: "home/providers/boat.png", hourly: "$0.018", monthly: "$13", bar: 22, times: "1.2×" },
  { name: "E2B", logo: "home/providers/e2b.png", hourly: "$0.166", monthly: "$121", bar: 199, times: "11×" },
  { name: "Daytona", logo: "home/providers/daytona.png", hourly: "$0.166", monthly: "$121", bar: 199, times: "11×" },
  { name: "Blaxel", logo: "home/providers/blaxel.png", hourly: "$0.166", monthly: "$121", bar: 199, times: "11×" },
  { name: "Cloudflare", logo: "home/providers/cloudflare.png", hourly: "$0.180", monthly: "$131", bar: 217, times: "12×" },
  { name: "Modal", logo: "home/providers/modal.png", hourly: "$0.238", monthly: "$174", bar: 289, times: "16×" },
  { name: "Vercel Sandbox", logo: "home/providers/vercel.png", hourly: "$0.341", monthly: "$249", bar: 416, times: "23×" },
];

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
