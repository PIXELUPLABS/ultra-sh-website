import { createEffectScope } from "@/lib/effects/effect-scope";
import type { Cleanup } from "@/lib/dom/disposer";
import { setRootScale } from "@/lib/dom/root-scale";
import { startAtTop } from "@/lib/dom/scroll-restoration";
import { runInTasks } from "@/lib/dom/tasks";
import { initGlyphFields } from "@/lib/glyph-field/init-glyph-fields";
import { ScrollTrigger } from "@/lib/motion/gsap";
import { initHoverScramble, prepareAppearLabels } from "@/lib/motion/scramble";
import { initSmoothScroll } from "@/lib/motion/smooth-scroll";
import { createWhyPartsChannel } from "../lib/why-parts-channel";
import { initCalculator } from "./calculator/init-calculator";
import { initGpuFigure } from "./gpu/init-gpu-figure";
import { initGpuScroll } from "./gpu/gpu-scroll";
import { initGpuSideGlow } from "./gpu/gpu-side-glow";
import { createHeroIntro, initHeroCoordinates } from "./hero/hero-intro";
import { initPartnerWave } from "./partners/partner-wave";
import { initPerformanceChart } from "./performance/performance-chart";
import { initProblemCardsScroll, initProblemStacking } from "./problem/problem-cards";
import { initProblemIllustrations } from "./problem/init-problem-illustrations";
import { initAppearLabels, initFadeUps, initHeadlineReveals, initStatsReveal } from "./scroll-reveals";
import { initStatsGlow } from "./stats/stats-glow";
import { initWhyArt } from "./why/init-why-art";
import { initWhyPoints } from "./why/why-points";

/** How long the page waits for its fonts before revealing anyway (ms). */
const FONT_WAIT = 1500;

/**
 * Starts every interaction and scroll animation on the home page, in dependency order, and returns one
 * cleanup that stops and undoes all of it. Interactions run for everyone; the scroll and intro motion
 * only without a reduced-motion preference.
 *
 * The steps run one task each (the page stays hidden until the last one reveals it), so start-up never
 * holds the main thread in one long block; unmounting part-way stops the remaining steps.
 */
export function initHomePage(): Cleanup {
  const scope = createEffectScope();
  const root = document.documentElement;
  const reveal = () => root.classList.remove("is-loading");

  // shared between steps
  let appearLabels: ReturnType<typeof prepareAppearLabels>;
  let whyParts: ReturnType<typeof createWhyPartsChannel>;
  let hero: HTMLElement;
  let cta: HTMLElement | null;
  let intro: ReturnType<typeof createHeroIntro>;

  const steps: Array<() => void | "stop"> = [
    () => {
      startAtTop(scope);
      setRootScale();
      initGpuFigure(scope);
      initGlyphFields(scope);
      if (!scope.motion) {
        root.classList.add("no-motion");
        scope.add(() => root.classList.remove("no-motion"));
      }
    },
    () => {
      initHoverScramble(scope);
      appearLabels = prepareAppearLabels(scope);
      initPartnerWave(scope);
      initGpuSideGlow(scope);
    },
    () => {
      initCalculator(scope);
      initPerformanceChart(scope);
      initStatsGlow(scope);
    },
    () => {
      const setStacking = initProblemStacking(scope);
      initSmoothScroll(scope, document.querySelector<HTMLElement>("[data-nav]"));
      scope.on(window, "resize", () => {
        setRootScale();
        setStacking();
      });
    },
    () => {
      // the drawings: inlined and animated part by part as their SVGs arrive
      initProblemIllustrations(scope);
      whyParts = createWhyPartsChannel();

      if (!scope.motion) {
        initWhyArt(scope, whyParts);
        reveal();
        return "stop";
      }
    },
    () => {
      hero = document.querySelector<HTMLElement>("[data-hero]")!;
      cta = document.querySelector<HTMLElement>(".cta");
      initAppearLabels(scope, appearLabels, hero, cta);
      intro = createHeroIntro(scope, hero);
      initHeroCoordinates(scope, hero);
    },
    () => {
      initHeadlineReveals(scope, cta);
      initFadeUps(hero);
      initStatsReveal();
    },
    () => initGpuScroll(scope),
    () => initProblemCardsScroll(scope),
    () => initWhyPoints(scope, whyParts),
    () => initWhyArt(scope, whyParts),
    () => {
      // reveal once the fonts are in (or after FONT_WAIT), then measure every trigger and play the intro
      let started = false;
      const start = scope.safe(() => {
        if (started || scope.disposed) return;
        started = true;
        reveal();
        ScrollTrigger.refresh();
        intro.play(0);
      });
      Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, FONT_WAIT))]).then(start);
      if (document.readyState !== "complete") scope.on(window, "load", () => ScrollTrigger.refresh());
    },
  ];

  // each step runs inside the scope's GSAP context, so what it creates is reverted on unmount
  void runInTasks(
    steps.map((step) => scope.safe(step)),
    () => scope.disposed,
  );

  return () => scope.dispose();
}
