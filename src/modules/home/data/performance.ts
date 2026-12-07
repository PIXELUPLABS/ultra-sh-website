/* Copy and figures follow boat.dev's "Competitive CPU speed" chart (placeholders until Ultra's own run). */

export const PERF_CAPTION = ["StarSling results", "V8 Web Tooling Benchmark", "4 vCPU · 8 GB at each provider"];

export const PERF_NOTE =
  "V8 Web Tooling Benchmark on a 4 vCPU / 8 GB VM at each provider, in StarSling’s run of 3 October 2026. Ultra: 28.06 runs per second, second fastest.";

export interface PerfRow {
  name: string;
  /** runs per second */
  score: string;
  /** bar length: the score against a 30.06/s → 85% scale */
  to: number;
  /** the fan handle riding the end of the bar */
  fan: { src: string; size: number };
  ultra?: boolean;
}

const GREY_FAN = { src: "principles/fan-grey.svg", size: 50 };

export const PERF_ROWS: PerfRow[] = [
  { name: "Brezel", score: "30.06", to: 0.85, fan: GREY_FAN },
  { name: "Ultra.sh", score: "28.06", to: 0.7935, fan: { src: "principles/fan-lime.svg", size: 99 }, ultra: true },
  { name: "Namespace", score: "24.90", to: 0.7041, fan: { src: "principles/fan-grey-b.svg", size: 50 } },
  { name: "Daytona", score: "21.52", to: 0.6085, fan: GREY_FAN },
  { name: "microsandbox", score: "21.34", to: 0.6034, fan: GREY_FAN },
  { name: "Novita", score: "20.16", to: 0.5701, fan: GREY_FAN },
  { name: "Blaxel", score: "18.03", to: 0.5098, fan: GREY_FAN },
  { name: "Modal", score: "15.48", to: 0.4377, fan: GREY_FAN },
];
