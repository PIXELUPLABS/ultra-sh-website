import { SteppedSlider } from "@/components/ui/stepped-slider";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { SectionHead } from "@/modules/home-v2/components/section-head";
import { CALC_COPY, FLEET_SLIDERS, INCLUDED, INITIAL_FLEET } from "../../data/calculator";
import { fleetOutput, fleetQuote } from "../../lib/fleet-model";
import { FleetSaving } from "./fleet-saving";
import { PlanTable } from "./plan-table";
import { ProviderCosts } from "./provider-costs";

/**
 * 03 · Calculator (cream): the head, then the included list beside the sliders and the costs, then the plans beside
 * the saving. Rendered at the design's starting fleet; effects/fleet-calculator.ts drives the
 * sliders and every figure from then on, with the same model (lib/fleet-model.ts).
 */
export function CalculatorSection() {
  const quote = fleetQuote(INITIAL_FLEET);
  return (
    <section className="hv-section cp-light cp-calc" aria-labelledby="calc-title" data-fleet="">
      <SectionHead
        light
        className="cp-head cp-head--light cp-head--deep"
        title={
          <SplitHeading id="calc-title" className="split-display hv-title" indent>
            Your Annual Fleet
            <br />
            <span className="split-dim">Savings.</span>
          </SplitHeading>
        }
        text={CALC_COPY.text}
      />
      <div className="hv-row hv-row--light">
        <div className="cp-lead cp-lead--top">
          <p className="cp-mono">{CALC_COPY.included}</p>
          <ul className="cp-incl">
            {INCLUDED.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="cp-calc__content">
          <div className="cp-calc__inputs">
            {FLEET_SLIDERS.map((s) => (
              <SteppedSlider
                key={s.key}
                name={s.key}
                label={s.label}
                ariaLabel={s.ariaLabel}
                marks={s.marks}
                min={s.min}
                max={s.max}
                value={INITIAL_FLEET[s.key]}
                output={fleetOutput(s.key, INITIAL_FLEET[s.key])}
                info={<img className="cp-info" src={img("compare/info.svg")} alt="" width={16} height={16} />}
              />
            ))}
          </div>
          <ProviderCosts quote={quote} />
        </div>
      </div>
      <div className="hv-row hv-row--light">
        <div className="cp-lead cp-lead--top">
          <p className="cp-mono">{CALC_COPY.plans}</p>
        </div>
        <div className="cp-plans">
          <PlanTable selected={INITIAL_FLEET.size} />
          <FleetSaving quote={quote} />
        </div>
      </div>
    </section>
  );
}
