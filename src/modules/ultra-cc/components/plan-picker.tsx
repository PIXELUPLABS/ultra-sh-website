"use client";

import { useEffect, useRef, useState } from "react";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SteppedSlider } from "@/components/ui/stepped-slider";
import { createEffectScope } from "@/lib/effects/effect-scope";
import { createCalculatorSlider } from "@/lib/effects/stepped-slider";
import { cssVars } from "@/lib/utils/css-vars";
import { type Plan, PLAN_ROWS } from "../data";
import { PlanPrice } from "./billing";

/*
 * A range's plans as one storage scale and one readout (in place of a card per plan): the site's stepped slider, in its
 * dark drawing (Figma 2274:2661), steps through the plans by storage, one stop per plan, and the readout shows the
 * chosen plan's name, price, rows and order button. The slider moves its own playhead and marks
 * (lib/effects/stepped-slider.ts) and only tells this component which plan it is on. Every plan's readout is in the page and only the chosen one shown, so search engines
 * read them all, and each button keeps the hover scramble bound to it at start-up (lib/motion/scramble.ts).
 */
export function PlanPicker({ plans }: { plans: Plan[] }) {
  const [index, setIndex] = useState(0);
  const scaleRef = useRef<HTMLDivElement>(null);
  const last = plans.length - 1;

  useEffect(() => {
    const slider = scaleRef.current?.querySelector<HTMLElement>("[data-slider]");
    if (!slider) return;
    const scope = createEffectScope();
    createCalculatorSlider(scope, slider, { format: (v) => plans[v].storage, onChange: setIndex });
    return () => scope.dispose();
  }, [plans]);

  return (
    <div className="uc-pick">
      <div className="uc-pick__scale" ref={scaleRef} style={cssVars({ "--stops": last })}>
        <SteppedSlider
          name="storage"
          label={PLAN_ROWS.storage}
          ariaLabel={PLAN_ROWS.storage}
          marks={plans.map((p, i) => ({ label: p.storage, value: i }))}
          min={0}
          max={last}
          value={0}
          output={plans[0].storage}
          playhead="playhead-dark.svg"
        />
      </div>

      <div aria-live="polite">
        {plans.map((p, i) => (
          <div className="uc-pick__plan" key={p.id} hidden={i !== index}>
            <div className="uc-pick__main">
              <div className="uc-pick__head">
                <h4 className="uc-pick__name">{p.name}</h4>
                <p className="uc-plan__series">{p.series}</p>
              </div>
              <PlanPrice id={p.id} />
              <ScrambleButton variant="light" label={p.action} srContext={p.name} className="uc-plan__btn" disabled={p.action === "No stock"} />
            </div>
            <dl className="uc-plan__rows">
              {[
                [PLAN_ROWS.storage, p.storage],
                [PLAN_ROWS.upload, p.upload],
                [PLAN_ROWS.speed, PLAN_ROWS.speedValue],
                [PLAN_ROWS.media, p.media],
              ].map(([name, value]) => (
                <div className="uc-plan__row" key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
              <div className="uc-plan__row uc-plan__row--where">
                <dt>{PLAN_ROWS.locations}</dt>
                <dd>
                  {p.locations.map((l) => (
                    <span className="uc-plan__place" key={l}>
                      {l}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
