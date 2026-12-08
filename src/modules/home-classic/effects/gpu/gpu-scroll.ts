import type { EffectScope } from "@/lib/effects/effect-scope";
import { remPx } from "@/lib/dom/root-scale";
import { gsap, ScrollTrigger } from "@/lib/motion/gsap";
import { scrambleIn } from "@/lib/motion/scramble";
import { splitWords } from "@/lib/motion/split-words";
import { EXPO } from "@/lib/motion/eases";

/* Section 2: the statement, then the GPU.
   Desktop: the section holds while you scroll. First the title rises in word by word; on the next
   scroll the GPU assembles (its layers fly together, scrubbed with the scroll) and its callouts draw;
   then it tilts a little as you keep scrolling, and the page moves on. Phones: no hold; the title rises
   in and the callouts draw as the drawing comes into view. */

/** How far apart (rem × 2.2) each layer starts before the GPU assembles. */
const SPREAD: Record<string, number> = { base: -3, plate: 1.5, fins: 3, pipes: 5, shroud: 9 };

export function initGpuScroll(scope: EffectScope): void {
  const gpuSection = document.querySelector<HTMLElement>("[data-gpu-section]");
  const gpuFig = document.querySelector<HTMLElement>("[data-gpu]");
  if (!gpuSection || !gpuFig) return;
  const gpuTitle = document.querySelector<HTMLElement>(".gpu__title");
  const split = gpuTitle ? splitWords(gpuTitle) : null;
  if (split) scope.add(split.revert);
  const titleWords = split ? split.words : [];
  const callLines = [...gpuFig.querySelectorAll<HTMLElement>(".callout")];
  const labels = [...gpuFig.querySelectorAll<HTMLElement>(".gpu__lbl")];

  let calls = false;
  const callouts = (on: boolean, delay = 0) => {
    if (on === calls) return;
    calls = on;
    gsap.killTweensOf(callLines);
    if (!on) {
      gsap.set(callLines, { scaleY: 0 });
      labels.forEach((l) => {
        gsap.killTweensOf(l);
        l.textContent = " ";
      });
      return;
    }
    gsap.fromTo(callLines, { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: "expo.inOut", stagger: 0.08, delay });
    labels.forEach((l, i) => {
      gsap.killTweensOf(l);
      scrambleIn(scope, l, delay + 0.35 + i * 0.15);
    });
  };
  gsap.set(callLines, { scaleY: 0 });

  const mm = gsap.matchMedia();
  scope.add(() => mm.revert());
  mm.add("(min-width: 901px)", () => {
    // timeline units: 0–1 title, 1–2 the GPU assembles, 2–2.9 the slow tilt, 2.9–3.8 it rests, finished,
    // for a beat (about a second of scrolling) before the page moves on
    const tl = gsap.timeline({ defaults: { ease: "none" } });
    tl.from(titleWords, { yPercent: 115, duration: 0.5, stagger: 0.5 / Math.max(1, titleWords.length), ease: "power2.out" }, 0);
    tl.fromTo(gpuFig, { scale: 0.86, rotate: -4, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 1, ease: "power2.out" }, 1);
    Object.entries(SPREAD).forEach(([layer, v]) => {
      tl.fromTo(`[data-layer="${layer}"]`, { y: () => remPx() * v * 2.2 }, { y: 0, duration: 1, ease: "power2.out" }, 1);
    });
    tl.fromTo(gpuFig, { rotate: 0, y: 0 }, { rotate: 1.8, y: () => -remPx() * 1.2, duration: 0.9, immediateRender: false }, 2);
    tl.to({}, { duration: 0.9 }, 2.9); // the hold
    tl.eventCallback("onUpdate", () => callouts(tl.time() >= 1.85, 0.05));
    ScrollTrigger.create({
      trigger: gpuSection,
      // a section taller than the window holds with its bottom (the figure's labels) in view
      start: () => (gpuSection.offsetHeight > window.innerHeight ? "bottom bottom" : "top top"),
      end: () => `+=${Math.round(window.innerHeight * 2.5)}`, // 1.9 windows for 0–2.9, +0.6 for the hold
      // scrub 1: the timeline eases after the scroll for about a second instead of tracking each pixel
      pin: true, scrub: 1, animation: tl, invalidateOnRefresh: true,
      refreshPriority: 2, // highest on the page: its added height is measured before everything below
    });
    return () => {
      callouts(false);
      gsap.set([gpuFig, ...titleWords], { clearProps: "all" });
    };
  });
  mm.add("(max-width: 900px)", () => {
    gsap.from(titleWords, {
      yPercent: 115, duration: 1.2, ease: EXPO, stagger: 0.035,
      scrollTrigger: { trigger: gpuTitle, start: "top 88%", toggleActions: "play none none reverse" },
    });
    ScrollTrigger.create({ trigger: gpuFig, start: "top 75%", onEnter: () => callouts(true), onLeaveBack: () => callouts(false) });
    // a short hold once the whole drawing is in view (its callouts drawn), before the page moves on
    ScrollTrigger.create({
      trigger: gpuSection, start: "bottom bottom", end: () => `+=${Math.round(window.innerHeight * 0.6)}`,
      pin: true, anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: 2,
    });
    return () => callouts(false);
  });
}
