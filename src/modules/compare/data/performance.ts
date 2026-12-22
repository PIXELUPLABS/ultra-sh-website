import type { BenchmarkRowData } from "@/components/sections/benchmark-row";

export const PERF_COPY = {
  eyebrow: "CPU Performance",
  lines: ["Unmanaged VMs", "Managed hosts", "People on duty 24/7"],
  text: "Same benchmark, same size, at every provider. Ultra.sh runs on hardware we tune ourselves, so the same job finishes sooner.",
  note: "Runs per second on the V8 Web Tooling Benchmark, 4 vCPU · 8 GB at every provider. Higher is better.",
  /* no benchmark page yet: the home page's chart */
  learnMore: { label: "Learn more", context: "about the CPU benchmark", href: "/#performance" },
} as const;

const GREY_FAN = { src: "principles/fan-grey.svg", size: 50 };
/** fill width in the design ÷ its track (596px; Ultra's 594px) */
const share = (fill: number, track = 596) => +(fill / track).toFixed(4);

/* Ultra's figure is a placeholder in the design ("XX.XX"), kept as drawn. */
export const PERF_ROWS: BenchmarkRowData[] = [
  { name: "Ultra.sh", score: "XX.XX", to: share(503.55, 594), fan: { src: "principles/fan-lime.svg", size: 99 }, ultra: true },
  { name: "Brezel", score: "30.06", to: share(463), fan: GREY_FAN },
  { name: "boat", score: "28.06", to: share(432), fan: { src: "principles/fan-grey-b.svg", size: 50 } },
  { name: "Daytona", score: "21.52", to: share(332), fan: GREY_FAN },
  { name: "Blaxel", score: "18.03", to: share(278), fan: GREY_FAN },
  { name: "Modal", score: "15.48", to: share(239), fan: GREY_FAN },
  { name: "Vercel Sandbox", score: "12.66", to: share(195), fan: GREY_FAN },
  { name: "E2B", score: "11.08", to: share(171), fan: GREY_FAN },
];
