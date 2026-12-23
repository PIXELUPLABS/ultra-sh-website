import type { EffectScope } from "@/lib/effects/effect-scope";
import { createCalculatorSlider, type SliderController } from "@/lib/effects/stepped-slider";
import { gsap } from "@/lib/motion/gsap";
import { scrambleOnce } from "@/lib/motion/scramble";
import { INITIAL_FLEET, type FleetKey, type FleetState } from "../data/calculator";
import { fleetOutput, fleetQuote, money } from "../lib/fleet-model";

/**
 * The fleet calculator: four sliders (and the plan table's rows) set the fleet; each change re-prices it
 * on Ultra and at the other providers, and the annual saving against the cheapest of them. The saving
 * is simply there as the page opens; it morphs from one value to the next, scrambling, when a plan row
 * is picked.
 */
export function initFleetCalculator(scope: EffectScope): void {
  const root = document.querySelector<HTMLElement>("[data-fleet]");
  if (!root) return;

  const state: FleetState = { ...INITIAL_FLEET };
  const costs = new Map([...root.querySelectorAll<HTMLElement>("[data-cost]")].map((el) => [el.dataset.cost!, el]));
  const out: Record<string, HTMLElement> = {};
  root.querySelectorAll<HTMLElement>("[data-out]").forEach((el) => (out[el.dataset.out!] = el));
  const rows = [...root.querySelectorAll<HTMLElement>("[data-plan]")];

  /** `morph`: the saving scrambles from its old value into the new one (a plan row picked) */
  const update = (morph = false) => {
    const q = fleetQuote(state);
    costs.get("Ultra")!.textContent = `${money(q.ultraMonthly)}/mo`;
    q.others.forEach((p) => {
      const el = costs.get(p.name);
      if (el) el.textContent = `${money(p.monthly)}/mo`;
    });
    out.vs.textContent = `vs ${q.vs}`;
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
}
