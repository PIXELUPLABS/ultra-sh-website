import type { EffectScope } from "@/lib/effects/effect-scope";
import { createCalculatorSlider, type SliderController } from "@/lib/effects/stepped-slider";
import { remPx } from "@/lib/dom/root-scale";
import { gsap, ScrollTrigger } from "@/lib/motion/gsap";
import { scrambleIn, scrambleOnce } from "@/lib/motion/scramble";
import { INITIAL_FLEET, type FleetKey, type FleetState } from "../data/calculator";
import { fleetOutput, fleetQuote, money } from "../lib/fleet-model";

/**
 * The fleet calculator: four sliders (and the plan table's rows) set the fleet; each change re-prices it
 * on Ultra and at the other providers, and the annual saving against the cheapest of them. The saving
 * ($1,920) decodes in, the site's text scramble, as its card comes into view, and morphs from one value
 * to the next, scrambling, when a plan row is picked.
 */
export function initFleetCalculator(scope: EffectScope): void {
  const root = document.querySelector<HTMLElement>("[data-fleet]");
  if (!root) return;

  const state: FleetState = { ...INITIAL_FLEET };
  const costs = new Map([...root.querySelectorAll<HTMLElement>("[data-cost]")].map((el) => [el.dataset.cost!, el]));
  const out: Record<string, HTMLElement> = {};
  root.querySelectorAll<HTMLElement>("[data-out]").forEach((el) => (out[el.dataset.out!] = el));
  const rows = [...root.querySelectorAll<HTMLElement>("[data-plan]")];
  // set once the first update has written the figures (until then there is nothing to stop)
  let decoding = { stop() {} };

  /** `morph`: the saving scrambles from its old value into the new one (a plan row picked) */
  const update = (morph = false) => {
    const q = fleetQuote(state);
    costs.get("Ultra")!.textContent = `${money(q.ultraMonthly)}/mo`;
    q.others.forEach((p) => {
      const el = costs.get(p.name);
      if (el) el.textContent = `${money(p.monthly)}/mo`;
    });
    out.vs.textContent = `vs ${q.vs}`;
    decoding.stop();
    const saving = money(q.annualSaving);
    gsap.killTweensOf(out.saving);
    if (morph && !scope.reduceMotion && out.saving.textContent !== saving) scrambleOnce(out.saving, saving);
    else out.saving.textContent = saving;
    out.fleet.textContent = q.fleet;
    out.ultraMo.textContent = `${money(q.ultraMonthly)}/mo`;
    rows.forEach((r) => r.classList.toggle("is-on", +r.dataset.plan! === state.size));
  };

  const sliders: Partial<Record<FleetKey, SliderController>> = {};
  root.querySelectorAll<HTMLElement>("[data-slider]").forEach((wrap) => {
    const key = wrap.dataset.slider as FleetKey;
    const slider = createCalculatorSlider(scope, wrap, {
      format: (v) => fleetOutput(key, v),
      onChange: (v) => {
        state[key] = v;
        update();
      },
    });
    state[key] = +slider.input.value;
    sliders[key] = slider;
  });

  // a plan row picks that size
  rows.forEach((r) =>
    scope.on(r, "click", () => {
      const s = sliders.size;
      if (!s) return;
      s.input.value = r.dataset.plan!;
      s.sync();
      state.size = +s.input.value;
      update(true);
    }),
  );
  update();
  decoding = holdSaving(scope, out.saving);
}

/**
 * The saving figure, blank until its card is in view, then decoding into its value. It keeps its size
 * meanwhile (a fixed width: a scrambled frame can be wider than "$1,920"; it spills into the gap instead of
 * pushing "/ year" along), so nothing moves. A slider moved before or during it shows the new value at once.
 */
function holdSaving(scope: EffectScope, el: HTMLElement | undefined): { stop(): void } {
  const idle = { stop() {} };
  if (!el || scope.reduceMotion) return idle;
  const card = el.closest<HTMLElement>(".cp-saving") ?? el;
  const r = el.getBoundingClientRect();
  el.dataset.originalText = el.textContent ?? "";
  el.style.display = "inline-block";
  el.style.width = `${(r.width / remPx()).toFixed(3)}rem`;
  el.style.height = `${(r.height / remPx()).toFixed(3)}rem`;
  el.style.whiteSpace = "nowrap";
  el.textContent = "\u00a0";
  let done = false;
  const release = () => {
    if (done) return;
    done = true;
    trigger.kill();
    gsap.killTweensOf(el);
    ["display", "width", "height", "white-space"].forEach((p) => el.style.removeProperty(p));
    delete el.dataset.originalText;
  };
  const trigger = ScrollTrigger.create({
    trigger: card, start: "top 80%", once: true,
    onEnter: scope.safe(() => {
      scrambleIn(scope, el, 0.15);
      gsap.delayedCall(1.5, () => { if (!done && !scope.disposed) release(); });
    }),
  });
  scope.add(() => {
    if (!done) el.textContent = el.dataset.originalText ?? el.textContent;
    release();
  });
  return { stop: release };
}
