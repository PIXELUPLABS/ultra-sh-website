import type { EffectScope } from "@/lib/effects/effect-scope";
import { EXPO } from "@/lib/motion/eases";
import { gsap } from "@/lib/motion/gsap";
import { scrambleIn } from "@/lib/motion/scramble";
import { HERO_REGIONS } from "../../data/hero";
import { appearDelay } from "../scroll-reveals";

/** Seconds each region shows before the coordinates decode to the next. */
const REGION_HOLD = 3.2;

/**
 * Hero intro on load: ULTRA.SH rises out of its mask, the bar draws down and the service tags decode.
 * Lines, pattern, coordinates and CTA stay put; no scroll parallax. Returned paused: it plays once the
 * page is revealed.
 */
export function createHeroIntro(scope: EffectScope, hero: HTMLElement): gsap.core.Timeline {
  return gsap
    .timeline({ paused: true, defaults: { ease: EXPO } })
    .from("[data-hero-mark]", { yPercent: 105, duration: 1.4 }, 0.1)
    .from("[data-hero-bar]", { scaleY: 0, duration: 1.2, ease: "expo.inOut" }, 0.15)
    .add(
      scope.safe(() => hero.querySelectorAll<HTMLElement>("[data-scramble-text]").forEach((el) => scrambleIn(scope, el, appearDelay(el)))),
      0.5,
    );
}

/**
 * Hero coordinates: a tour of the regions. Every 3.2s they decode to the next one, latitude first,
 * longitude a beat after it. Only while the hero is on screen.
 */
export function initHeroCoordinates(scope: EffectScope, hero: HTMLElement): void {
  const coordEls = [...hero.querySelectorAll<HTMLElement>(".hero__coords p")];
  if (coordEls.length !== 2) return;
  coordEls.forEach((p, j) => scope.add(() => (p.textContent = HERO_REGIONS[0][j])));
  let region = 0, call: gsap.core.Tween | null = null, heroOn = true;
  const nextRegion = scope.safe(() => {
    region = (region + 1) % HERO_REGIONS.length;
    coordEls.forEach((p, j) => {
      const text = HERO_REGIONS[region][j];
      gsap.to(p, { scrambleText: { chars: "0123456789", text, speed: 1 }, duration: 0.9, delay: j * 0.18, ease: "power2.out" });
    });
    call = heroOn ? gsap.delayedCall(REGION_HOLD, nextRegion) : null;
  });
  const schedule = scope.safe(() => {
    call = gsap.delayedCall(REGION_HOLD, nextRegion);
  });
  scope.add(() => call?.kill());
  scope
    .observe(
      new IntersectionObserver(([en]) => {
        heroOn = en.isIntersecting;
        if (heroOn && !call) schedule();
        else if (!heroOn && call) {
          call.kill();
          call = null;
        }
      }),
    )
    .observe(hero);
}
