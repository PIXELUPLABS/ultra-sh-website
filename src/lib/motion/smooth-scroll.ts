import Lenis from "lenis";
import type { EffectScope } from "@/lib/effects/effect-scope";
import { gsap, ScrollTrigger } from "./gsap";

/** How far down the page (px) scrolling down hides the nav. */
const NAV_HIDE_AFTER = 240;

/**
 * Lenis smooth scrolling (driven by GSAP's ticker, so ScrollTrigger reads the same frame), the nav that
 * hides while scrolling down and returns on the way up, and #links that glide to their section.
 */
export function initSmoothScroll(scope: EffectScope, nav: HTMLElement | null): void {
  let lenis: Lenis | null = null;
  let lastY = 0;
  const onScrollNav = (y: number) => {
    nav?.classList.toggle("is-hidden", y > lastY && y > NAV_HIDE_AFTER);
    // on phones the bar turns clear over the content (styles/layout/nav-menu.css), but only once the page's
    // content has slid fully under it: before that, the space behind it is the lime footer pinned under the
    // page, which showed through as a lime band near the top
    const main = document.querySelector<HTMLElement>("main");
    nav?.classList.toggle("is-scrolled", y > 8 && (!main || y >= main.offsetTop));
    lastY = y;
  };
  if (nav) scope.add(() => nav.classList.remove("is-hidden", "is-scrolled"));

  if (scope.motion) {
    const instance = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis = instance;
    instance.on("scroll", (e: Lenis) => {
      ScrollTrigger.update();
      onScrollNav(e.scroll);
    });
    const raf = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    scope.add(() => {
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      instance.destroy();
    });
  } else {
    scope.on(window, "scroll", () => onScrollNav(window.scrollY), { passive: true });
  }

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    scope.on(a, "click", (e) => {
      const id = a.getAttribute("href")!;
      const target = id === "#top" ? 0 : document.querySelector<HTMLElement>(id);
      if (target === null) return;
      e.preventDefault();
      const behavior: ScrollBehavior = scope.reduceMotion ? "auto" : "smooth";
      if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 });
      else if (target === 0) window.scrollTo({ top: 0, behavior });
      else target.scrollIntoView({ behavior });
    });
  });
}
