/* Ultra vs E2B (Figma 2503:1140): the page's copy, word for word. */

export const HERO = {
  eyebrow: "Compare / E2B",
  glanceLabel: "At a glance",
  glanceNote: "Same 2 vCPU · 4 GB size at list prices, checked 23 November 2026.",
} as const;

export interface Glance {
  label: string;
  ultra: string;
  e2b: string;
}

export const GLANCE: Glance[] = [
  { label: "Price, 2 vCPU · 4 GB", ultra: "$0.0151 an hour", e2b: "$0.166 an hour" },
  { label: "While paused", ultra: "Disk only", e2b: "Free" },
  { label: "Fork a sandbox", ultra: "Coming", e2b: "With memory, up to 20" },
];

export const STANDS_OUT = {
  eyebrow: "Where Ultra stands out",
  text: "Three reasons teams pick Ultra over E2B.",
  label: "Ultra vs E2B",
  cards: [
    { title: "A tenth of the price", text: "$0.0151 an hour for 2 vCPU and 4 GB, against $0.166 on E2B. Running all month, that is $11 against $121." },
    { title: "Servers we own", text: "Every sandbox is an isolated microVM on hardware Ultra owns and runs, billed per second." },
    { title: "A person, not a bot", text: "Submit a Support Ticket Directly From Your Dashboard, With Our Dedicated Team Available Around the Clock, 24/7." },
  ],
} as const;

export interface Profile {
  name: string;
  text: string;
  rows: [label: string, value: string][];
  ours?: boolean;
}

export const COMPANIES = {
  eyebrow: "The companies",
  text: "What each provider runs, where it runs and how you pay for it.",
  label: "Profiles",
};

export const PROFILES: Profile[] = [
  {
    name: "Ultra",
    ours: true,
    text: "Cloud computers for AI agents. Each sandbox is an isolated microVM on servers Ultra owns, billed per second.",
    rows: [
      ["Isolation", "Firecracker microVM, own kernel"],
      ["Hardware", "Servers Ultra owns and runs"],
      ["Locations", "Five cities on our own network"],
      ["Plans", "Starter at $0 a month, top up from $5"],
      ["Billing", "Per second; paused sandboxes pay for disk only"],
      ["Support", "People on duty 24/7"],
    ],
  },
  {
    name: "E2B",
    text: "An AI agent cloud that gives each agent session its own isolated Linux machine.",
    rows: [
      ["Isolation", "Firecracker microVM, own kernel"],
      ["Machine size", "1 to 8 vCPU and 1 to 8 GiB, self-serve"],
      ["Regions", "US; EU and APAC through support"],
      ["Plans", "Hobby at $0 with a $100 credit; Pro at $150 a month"],
      ["Self-hosting", "Open-source runtime (Apache-2.0)"],
      ["Compliance", "SOC 2 Type II"],
    ],
  },
];

export const BREAKDOWN = {
  eyebrow: "Key features",
  text: "How the two compare on the things teams ask about first.",
  rows: [
    ["Isolation", "Firecracker microVM with its own kernel", "Firecracker microVM with its own kernel and shared vCPUs"],
    ["Price, 2 vCPU · 4 GB", "$0.0151 an hour", "$0.166 an hour"],
    ["Running all month", "$11", "$121, plus a plan for runs over 1 hour"],
    ["While paused", "Compute billing stops; you pay for disk only", "Free, and kept indefinitely"],
    ["Pause and resume", "Memory and running processes kept", "Memory and disk, or filesystem only; resumes in about 1 s"],
    ["Fork", "Coming", "With memory, up to 20 copies per call"],
    ["Snapshots", "Coming", "With memory or filesystem; one snapshot starts many sandboxes"],
    ["Regions", "Five cities on our own network", "US by default; EU and APAC through support"],
    ["Secrets", "Managed secrets not supported yet", "Header injection in private beta"],
  ] as [string, string, string][],
};

export const PERFORMANCE = {
  eyebrow: "Performance",
  text: "V8 Web Tooling Benchmark at 4 vCPU and 8 GB. Higher is better.",
  label: "Runs per second",
  note: "E2B: StarSling run of 3 October 2026, rank 7 of 15 (shared). Ultra: our run on the same benchmark.",
  /** share: the bar's length (Figma: E2B 184 of 497) */
  runs: [
    { name: "Ultra", figure: "XX.XX", rank: "Rank [n] of 15", share: 1, ours: true },
    { name: "E2B", figure: "11.08", rank: "Rank 7 of 15 (shared)", share: 184 / 497 },
  ],
};

export const SCENARIOS = {
  eyebrow: "Pricing",
  text: "Monthly bills for four common workloads, at public list prices.",
  rows: [
    { name: "One agent, 8 hours every workday", ultra: "$3", e2b: "$179" },
    { name: "One agent running all month", ultra: "$11", e2b: "$271", note: "Runs cap at 24 hours" },
    { name: "50 agents running all month", ultra: "$551", e2b: "$6,209", note: "Runs cap at 24 hours" },
    { name: "1,000 sandboxes at once", ultra: "$3", e2b: "$1,178", note: "Needs Pro++" },
  ] as { name: string; ultra: string; e2b: string; note?: string }[],
};

export const CHOOSE = {
  eyebrow: "Our take",
  text: "Both are good at different jobs. Here is how we would choose.",
  label: "Pick by workload",
  picks: [
    {
      title: "Use Ultra when",
      ours: true,
      points: [
        "Price per hour matters: about a tenth of E2B for the same 2 vCPU and 4 GB.",
        "You want to pay per second with no monthly plan to start.",
        "Agents run for long stretches and you want them on hardware the provider owns.",
        "You want a person on the other end of every ticket, 24/7.",
      ],
    },
    {
      title: "Use E2B when",
      points: [
        "You need memory forks, or one snapshot that starts many sandboxes.",
        "Short jobs sleep between requests and should wake on the next call.",
        "You need outbound rules, EU or APAC regions, self-hosting or a SOC 2 report.",
        "You want a $0 plan with a one-time $100 credit to try things.",
      ],
    },
  ],
};

export const QUESTIONS = {
  eyebrow: "Questions",
  text: "Short answers to what people ask before switching.",
  items: [
    { q: "Is Ultra cheaper than E2B?", a: "Yes, at list prices. A 2 vCPU, 4 GB sandbox costs $0.0151 an hour on Ultra and $0.166 on E2B, about 11 times more." },
    { q: "Do both use Firecracker?", a: "Yes. Both run each sandbox as a Firecracker microVM with its own kernel, so one agent's work stays out of another's." },
    { q: "What does a paused sandbox cost?", a: "On Ultra, compute billing stops and you pay only for disk. On E2B, a paused sandbox is free and kept indefinitely." },
    { q: "Can I fork a running sandbox?", a: "E2B forks with memory, up to 20 copies per call. Forking on Ultra is coming." },
  ],
  moreLabel: "More comparisons",
  /* no pages for these yet, so they aren't links (as on /compare) */
  more: [
    { title: "Ultra vs boat", text: "Agent VMs from $0.018 an hour" },
    { title: "Ultra vs Daytona", text: "Sandboxes on a shared kernel" },
    { title: "Ultra vs Modal", text: "Serverless sandboxes on gVisor" },
    { title: "Ultra vs Vercel Sandbox", text: "MicroVMs billed for active CPU" },
    { title: "Ultra vs Blaxel", text: "MicroVMs billed for active time" },
    { title: "Ultra vs Runloop", text: "Devboxes for coding agents" },
  ],
};
