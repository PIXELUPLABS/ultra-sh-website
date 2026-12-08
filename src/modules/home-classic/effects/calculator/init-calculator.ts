import type { EffectScope } from "@/lib/effects/effect-scope";
import { gsap } from "@/lib/motion/gsap";
import { INITIAL_STATE, type CalculatorKey, type CalculatorState } from "../../data/calculator";
import { money, providerMonthly, quote, sliderOutput, ULTRA_BAR_SHARE } from "../../lib/calculator-model";
import { createCalculatorSlider, type SliderController } from "@/lib/effects/stepped-slider";

/**
 * The calculator: four sliders (and the size table's rows) set the fleet; the quote updates every
 * provider's month, the annual saving and its working. Money figures count to their new value.
 */
export function initCalculator(scope: EffectScope): void {
  const calc = document.querySelector<HTMLElement>("[data-calc]");
  if (!calc) return;

  const state: CalculatorState = { ...INITIAL_STATE };
  const costs = [...calc.querySelectorAll<HTMLElement>("[data-cost]")].map((el) => ({ el, k: parseFloat(el.dataset.cost!) }));
  const ultraBar = calc.querySelector<HTMLElement>("[data-ultra-bar]");
  const out: Record<string, HTMLElement> = {};
  calc.querySelectorAll<HTMLElement>("[data-out]").forEach((el) => (out[el.dataset.out!] = el));
  const rows = [...calc.querySelectorAll<HTMLElement>("[data-plan]")];

  // the money figures shown right now (they tween to each new quote)
  const shown = { ultra: 0, saving: 0 };
  const paint = () => {
    costs.forEach(({ el, k }) => {
      el.textContent = providerMonthly(shown.ultra, k);
    });
    out.saving.textContent = money(shown.saving);
    out.ultraMo.textContent = `${money(shown.ultra)}/mo`;
  };
  const update = scope.safe((instant?: boolean) => {
    const q = quote(state);
    out.formula.textContent = q.formula;
    out.fleet.textContent = q.fleet;
    rows.forEach((r) => r.classList.toggle("is-on", +r.dataset.plan! === state.size));
    ultraBar?.style.setProperty("--b", ULTRA_BAR_SHARE.toFixed(4));
    const next = { ultra: q.ultraMonthly, saving: q.annualSaving };
    if (scope.motion && !instant) gsap.to(shown, { ...next, duration: 0.6, ease: "power3.out", overwrite: true, onUpdate: paint });
    else {
      Object.assign(shown, next);
      paint();
    }
  });
  scope.add(() => gsap.killTweensOf(shown));

  const sliders: Partial<Record<CalculatorKey, SliderController>> = {};
  calc.querySelectorAll<HTMLElement>("[data-slider]").forEach((wrap) => {
    const key = wrap.dataset.slider as CalculatorKey;
    const slider = createCalculatorSlider(scope, wrap, {
      format: (v) => sliderOutput(key, v),
      onChange: (v) => {
        state[key] = v;
        update();
      },
    });
    state[key] = +slider.input.value;
    sliders[key] = slider;
  });

  // a size table row picks that size
  rows.forEach((r) =>
    scope.on(r, "click", () => {
      const s = sliders.size;
      if (!s) return;
      s.input.value = r.dataset.plan!;
      s.sync();
      state.size = +s.input.value;
      update();
    }),
  );
  update(true);
}
