"use client";

import { type CSSProperties, useId, useState } from "react";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { cx } from "@/lib/utils/cx";
import { type Plan, PLAN_ROWS } from "../data";
import { PlanPrice } from "./billing";

/*
 * A range's plans as one storage scale and one readout (in place of a card per plan): the slider steps through the
 * plans by storage, the ticks under it are the same stops as buttons, and the readout shows the chosen plan's name,
 * price, rows and order button. Every plan's readout is in the page and only the chosen one shown, so search engines
 * read them all, and each button keeps the hover scramble bound to it at start-up (lib/motion/scramble.ts).
 */
export function PlanPicker({ plans }: { plans: Plan[] }) {
  const [index, setIndex] = useState(0);
  const id = useId();
  const plan = plans[index];
  const last = plans.length - 1;

  return (
    <div className="uc-pick" style={{ "--n": plans.length, "--p": `${(index / last) * 100}%` } as CSSProperties}>
      <div className="uc-pick__scale">
        <div className="uc-pick__label">
          <label htmlFor={`${id}-range`} className="uc-unit">
            {PLAN_ROWS.storage}
          </label>
          <span className="uc-unit">
            {plans[0].storage} – {plans[last].storage}
          </span>
        </div>
        <input
          id={`${id}-range`}
          className="uc-pick__range"
          type="range"
          min={0}
          max={last}
          step={1}
          value={index}
          aria-valuetext={`${plan.storage}, ${plan.name}`}
          aria-controls={`${id}-plan`}
          onChange={(e) => setIndex(Number(e.target.value))}
        />
        <div className="uc-pick__ticks" role="group" aria-label={PLAN_ROWS.storage}>
          {plans.map((p, i) => (
            <button key={p.id} type="button" className={cx("uc-pick__tick", i === index && "is-on")} aria-pressed={i === index} aria-label={`${p.storage}, ${p.name}`} onClick={() => setIndex(i)}>
              {p.storage}
            </button>
          ))}
        </div>
      </div>

      <div id={`${id}-plan`} aria-live="polite">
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
