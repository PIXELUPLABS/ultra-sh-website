import type { EffectScope } from "@/lib/effects/effect-scope";
import { ScrollTrigger } from "@/lib/motion/gsap";

/** how long each feature stays open before the list moves on by itself (ms) */
const FEATURE_TIME = 6000;

/**
 * The feature list: the open feature's line fills with lime as a progress loader, and when it is full the
 * next feature opens (after the last, the first). A click, or the arrow keys, Home and End, opens a feature
 * and starts its loader afresh. The loader runs only while the list is on screen and the page is visible;
 * with reduced motion nothing moves on by itself (the open feature's line stands full). Tabs in the ARIA
 * sense, a vertical list, so up and down move between them.
 */
export function initFeatureTabs(scope: EffectScope): void {
  const root = document.querySelector<HTMLElement>("[data-feature-tabs]");
  if (!root) return;
  const tabs = [...root.querySelectorAll<HTMLButtonElement>("[data-feature-tab]")];
  const panels = [...root.querySelectorAll<HTMLElement>("[data-feature-panel]")];
  const list = root.querySelector<HTMLElement>(".hv-feat__side");
  const n = tabs.length;
  let current = Math.max(0, tabs.findIndex((t) => t.classList.contains("is-on")));
  let elapsed = 0, last = 0, raf = 0, inView = false;

  const progress = (p: number) => tabs.forEach((t, i) => t.style.setProperty("--p", i === current ? p.toFixed(4) : "0"));
  // on phones the list is a row of chips that scrolls sideways: bring the open one into view (the row only,
  // never the page)
  const reveal = (k: number) => {
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const t = tabs[k], l = t.offsetLeft, r = l + t.offsetWidth;
    if (l < list.scrollLeft || r > list.scrollLeft + list.clientWidth) list.scrollTo({ left: l - 16, behavior: scope.reduceMotion ? "auto" : "smooth" });
  };
  const select = (k: number, focus = false) => {
    current = k;
    elapsed = 0;
    tabs.forEach((t, i) => {
      const on = i === k;
      t.classList.toggle("is-on", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    progress(scope.reduceMotion ? 1 : 0);
    reveal(k);
    if (focus) tabs[k].focus();
  };

  const tick = (now: number) => {
    // real time, so a slow frame rate doesn't slow the loader; a gap over a second (a stall) counts as one
    elapsed += Math.min(1000, now - (last || now));
    last = now;
    if (elapsed >= FEATURE_TIME) select((current + 1) % n);
    progress(elapsed / FEATURE_TIME);
    raf = requestAnimationFrame(tick);
  };
  const run = () => {
    const go = inView && !document.hidden && !scope.reduceMotion;
    if (go && !raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    } else if (!go && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  scope.add(() => {
    cancelAnimationFrame(raf);
    tabs.forEach((t) => t.style.removeProperty("--p"));
  });

  tabs.forEach((t, i) => {
    scope.on(t, "click", () => select(i));
    scope.on(t, "keydown", (e) => {
      const k = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[(e as KeyboardEvent).key];
      if (k === undefined) return;
      e.preventDefault();
      select((k + n) % n, true);
    });
  });
  if (typeof IntersectionObserver !== "undefined") {
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      run();
    }, { threshold: 0.25 });
    io.observe(root);
    scope.add(() => io.disconnect());
  } else {
    inView = true;
  }
  scope.on(document, "visibilitychange", run);
  select(current);
  run();
}

/** The price table's bars grow from nothing as it comes into view, one row after another (CSS does the motion). */
export function initPriceBars(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const table = document.querySelector<HTMLElement>("[data-price-bars]");
  if (!table) return;
  table.classList.add("is-armed");
  scope.add(() => table.classList.remove("is-armed", "is-grown"));
  ScrollTrigger.create({ trigger: table, start: "top 80%", once: true, onEnter: scope.safe(() => table.classList.add("is-grown")) });
}
