import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { INITIAL_STATE, SLIDERS } from "../../data/calculator";
import { quote } from "../../lib/calculator-model";
import { LightSectionHead } from "../light-section/light-section-head";
import { AnnualSaving } from "./annual-saving";
import { CalculatorSlider } from "./calculator-slider";
import { PlanLimits } from "./plan-limits";
import { ProviderComparison } from "./provider-comparison";
import { SizeTable } from "./size-table";

/**
 * 05 · Calculator. Rendered here at its starting state; effects/calculator drives the sliders and every
 * figure from then on, with the same model (lib/calculator-model.ts).
 */
export function CalculatorSection() {
  const initial = quote(INITIAL_STATE);
  return (
    <section className="lsec calc" id="calculator" data-calc="">
      <LightSectionHead eyebrow={<Eyebrow label="Calculator" bracket="dark" dark />}>
        <SplitHeading className="display display--ink calc__title" indent="3.15em">
          See what Ultra<br />
          saves on your fleet<br />
          <span className="dim">every year</span>
        </SplitHeading>
      </LightSectionHead>

      <div className="lsec__band">
        <div className="lsec__side">
          <p className="lsec__cap" data-scramble-text="">
            Plan limits and included
          </p>
          <PlanLimits />
        </div>
        <div className="calc__content">
          <div className="calc__inputs">
            {SLIDERS.map((def) => (
              <CalculatorSlider def={def} value={INITIAL_STATE[def.key]} key={def.key} />
            ))}
          </div>
          <ProviderComparison ultraMonthly={initial.ultraMonthly} />
        </div>
      </div>

      <div className="lsec__band">
        <div className="lsec__side">
          <p className="lsec__cap" data-scramble-text="">
            Ultra VM sizes
          </p>
          <p className="lsec__note">
            Billed per second.<br />
            XLarge on $100+ plans.
          </p>
        </div>
        <div className="plans">
          <SizeTable selected={INITIAL_STATE.size} />
          <AnnualSaving quote={initial} />
        </div>
      </div>
    </section>
  );
}
