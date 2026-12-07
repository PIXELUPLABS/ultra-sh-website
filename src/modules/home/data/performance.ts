import type { BenchmarkRowData } from "@/components/sections/benchmark-row";

export const PERF_COPY = {
  eyebrow: "Performance",
  text: "Agents spend their day installing packages, running tests and building code. Every second they wait is a second you pay for. On Ultra.sh that work runs on fast hardware and a network we own, so it gets done sooner and costs less.",
  caption: ["CPU benchmark", "Single-core speed"],
  legend: ["Ultra.sh", "Other sandbox providers"],
} as const;

const GREY_FAN = { src: "home/fan-grey-dark.svg", size: 50 };
/** fill width in the design ÷ its track (596px; Ultra's 594px) */
const share = (fill: number, track = 596) => +(fill / track).toFixed(4);
const row = (name: string, rank: number, fill: number): BenchmarkRowData => ({ name, score: `#${rank}`, unit: "", to: share(fill), fan: GREY_FAN });

/* the design ranks the providers without naming them */
export const PERF_ROWS: BenchmarkRowData[] = [
  { name: "Ultra.sh", score: "#1", unit: "", to: share(503.55, 594), fan: { src: "home/fan-lime-dark.svg", size: 99 }, ultra: true },
  row("Provider A", 2, 393),
  row("Provider B", 3, 346),
  row("Provider C", 4, 310),
  row("Provider D", 5, 280),
  row("Provider E", 6, 244),
  row("Provider F", 7, 215),
  row("Provider G", 8, 179),
];
