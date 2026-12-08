import type { EffectScope } from "@/lib/effects/effect-scope";
import { gsap, ScrollTrigger } from "@/lib/motion/gsap";

/* Benchmark charts ([data-perf] sections of components/sections/benchmark-row; the home and compare pages):
   fans roll out to each provider's score.
   Each bar's fill grows to its share (--to) with the fan handle riding its end, and the score counts up.
   The fan moves on a transform (sub-pixel, no layout) and turns as if rolling on a 7rem wheel: slow
   enough that its 11 blades never strobe (a 2.5rem wheel spun ~5 turns a second at the start and
   flickered). Plays when the chart comes into view; Replay winds every bar back, then runs again. */

interface Row {
  fill: HTMLElement;
  fan: HTMLElement;
  val: HTMLElement;
  /** the fan's left edge from the fill end, as a share of the fan's width */
  offK: number;
  offPx: number;
  /** the row's track */
  bar: HTMLElement;
  /** its width, px */
  bw: number;
  /** the bar's final share of the track */
  to: number;
  /** the final score */
  end: number;
  /** the value is a number to count up to */
  count: boolean;
  /** 0 → 1 of the way to the final score */
  k: number;
}

export function initBenchmarkCharts(scope: EffectScope): void {
  document.querySelectorAll<HTMLElement>("[data-perf]").forEach((perf) => initChart(scope, perf));
}

function initChart(scope: EffectScope, perf: HTMLElement): void {
  const rows: Row[] = [...perf.querySelectorAll<HTMLElement>(".prow")].map((row) => {
    const val = row.querySelector<HTMLElement>(".prow__val")!, fan = row.querySelector<HTMLElement>(".prow__fan")!;
    fan.style.left = "0px";
    return {
      val, fan, fill: row.querySelector<HTMLElement>(".prow__fill")!, bar: row.querySelector<HTMLElement>(".prow__bar")!, bw: 0,
      // desktop: -1.5rem / -2.43rem of 5rem; the fan is smaller on tablets and phones, so the offset follows its size
      offK: row.classList.contains("prow--ultra") ? -0.486 : -0.3, offPx: 0,
      to: parseFloat(row.style.getPropertyValue("--to")) || 0, end: parseFloat(val.dataset.val!) || 0, count: !Number.isNaN(parseFloat(val.dataset.val!)), k: 1,
    };
  });
  scope.add(() =>
    rows.forEach((r) => {
      ["left", "transform"].forEach((p) => r.fan.style.removeProperty(p));
      r.fill.style.removeProperty("width");
      r.val.textContent = `${r.val.dataset.val}${r.val.dataset.unit ?? "/s"}`;
    }),
  );
  let roll = 1;
  const measure = () => {
    // each row's own track (Ultra's can be a little shorter than the rest)
    rows.forEach((r) => (r.bw = r.bar.getBoundingClientRect().width));
    const fw = rows.length ? rows[0].fan.offsetWidth : 0;
    rows.forEach((r) => {
      r.offPx = r.offK * fw;
    });
    roll = Math.max(1, fw * 1.4); // the wheel it rolls on: 7rem for the 5rem desktop fan
  };
  const setRow = (r: Row, k: number) => {
    r.k = k;
    const x = r.to * k * r.bw;
    r.fill.style.width = `${x.toFixed(2)}px`;
    r.fan.style.transform = `translate3d(${(x + r.offPx).toFixed(2)}px,0,0) rotate(${((x / roll) * 57.2958).toFixed(2)}deg)`;
    // scores count up with the bar; a rank ("#1") stays as it is
    if (r.count) r.val.textContent = `${(r.end * k).toFixed(2)}${r.val.dataset.unit ?? "/s"}`;
  };
  measure();
  rows.forEach((r) => setRow(r, scope.motion ? 0 : 1));
  scope.on(window, "resize", () => {
    measure();
    rows.forEach((r) => setRow(r, r.k));
  });

  let tl: gsap.core.Timeline | null = null;
  const play = scope.safe(() => {
    measure();
    if (!scope.motion) {
      rows.forEach((r) => setRow(r, 1));
      return;
    }
    if (tl) tl.kill();
    const timeline = gsap.timeline();
    tl = timeline;
    const from = rows.map((r) => r.k);
    const rewind = from.some((k) => k > 0.002);
    if (rewind) {
      // replay: every bar eases back to zero together first. 0.9s keeps the fans under ~14° a frame
      // (their blades sit 33° apart), so they visibly roll back instead of flickering
      const o = { t: 1 };
      timeline.to(o, { t: 0, duration: 0.9, ease: "power1.inOut", onUpdate: () => rows.forEach((r, i) => setRow(r, from[i] * o.t)) });
    }
    const at = rewind ? 1 : 0;
    rows.forEach((r, i) => {
      const o = { k: 0 };
      timeline.to(o, { k: 1, duration: 1.9, ease: "power2.out", onUpdate: () => setRow(r, o.k) }, at + i * 0.06);
    });
  });
  scope.add(() => tl?.kill());
  if (scope.motion) ScrollTrigger.create({ trigger: perf.querySelector("[data-perf-chart]") ?? perf, start: "top 75%", once: true, onEnter: play });
  const replay = perf.querySelector<HTMLElement>("[data-perf-replay]");
  if (replay) scope.on(replay, "click", play);
}
