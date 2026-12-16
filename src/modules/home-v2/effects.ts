import type { EffectScope } from "@/lib/effects/effect-scope";
import { ScrollTrigger } from "@/lib/motion/gsap";

/**
 * The feature list: a click (or the arrow keys, Home and End) opens a feature's panel. Tabs in the ARIA sense,
 * a vertical list, so up and down move between them.
 */
export function initFeatureTabs(scope: EffectScope): void {
  const root = document.querySelector<HTMLElement>("[data-feature-tabs]");
  if (!root) return;
  const tabs = [...root.querySelectorAll<HTMLButtonElement>("[data-feature-tab]")];
  const panels = [...root.querySelectorAll<HTMLElement>("[data-feature-panel]")];
  const select = (k: number, focus = false) => {
    tabs.forEach((t, i) => {
      const on = i === k;
      t.classList.toggle("is-on", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    if (focus) tabs[k].focus();
  };
  tabs.forEach((t, i) => {
    scope.on(t, "click", () => select(i));
    scope.on(t, "keydown", (e) => {
      const n = tabs.length;
      const k = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[(e as KeyboardEvent).key];
      if (k === undefined) return;
      e.preventDefault();
      select((k + n) % n, true);
    });
  });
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
