"use client";

import { type CSSProperties, useId, useState } from "react";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { cx } from "@/lib/utils/cx";
import { type Plan, PLAN_ROWS } from "../data";
import { PlanPrice } from "./billing";

/*
 * A group's plans as one storage scale and one readout (in place of a card per plan): the slider steps through the
 * plans by storage, the ticks under it are the same stops as buttons, and the readout shows the chosen plan's name,
 * price, rows and order button. Every plan's button is rendered and only the chosen one shown, so each keeps the
 * hover scramble bound to it at start-up (lib/motion/scramble.ts reads a button's label once).
 */
export function PlanPicker({ plans, storageLabel, light, initial = 0 }: { plans: Plan[]; storageLabel: string; light?: boolean; initial?: number }) {
  const [index, setIndex] = useState(initial);
  const id = useId();
  const plan = plans[index];
  const last = plans.length - 1;

  return (
    <div className="uc-pick" style={{ "--n": plans.length, "--p": `${(index / last) * 100}%` } as CSSProperties}>
      <div className="uc-pick__scale">
        <div className="uc-pick__label">
          <label htmlFor={`${id}-range`} className="uc-unit">
            {storageLabel}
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
        <div className="uc-pick__ticks" role="group" aria-label={storageLabel}>
          {plans.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={cx("uc-pick__tick", i === index && "is-on", p.action === "No Stock" && "is-out")}
              aria-pressed={i === index}
              aria-label={`${p.storage}, ${p.name}`}
              onClick={() => setIndex(i)}
            >
              {p.storage}
            </button>
          ))}
        </div>
      </div>

      <div className={cx("uc-pick__plan", plan.action === "No Stock" && "is-sold-out")} id={`${id}-plan`} aria-live="polite">
        <div className="uc-pick__main">
          <div className="uc-pick__head">
            <h3 className="uc-pick__name">{plan.name}</h3>
            <p className="uc-plan__series">{plan.series}</p>
          </div>
          <PlanPrice id={plan.id} />
          <div className="uc-pick__btns">
            {plans.map((p) => (
              <ScrambleButton key={p.id} variant={light ? "ink" : "light"} label={p.action} className="uc-plan__btn" disabled={p.action === "No Stock"} hidden={p.id !== plan.id} />
            ))}
          </div>
        </div>
        <dl className="uc-plan__rows">
          <div className="uc-plan__row">
            <dt>{storageLabel}</dt>
            <dd>{plan.storage}</dd>
          </div>
          <div className="uc-plan__row">
            <dt>{PLAN_ROWS.upload}</dt>
            <dd>{plan.upload}</dd>
          </div>
          <div className="uc-plan__row">
            <dt>{PLAN_ROWS.speed}</dt>
            <dd>{PLAN_ROWS.speedValue}</dd>
          </div>
          <div className="uc-plan__row">
            <dt>{PLAN_ROWS.media}</dt>
            <dd className={cx(plan.media === "Not Allowed" && "is-none")}>{plan.media}</dd>
          </div>
          <div className="uc-plan__row uc-plan__row--where">
            <dt>{PLAN_ROWS.locations}</dt>
            <dd>
              {plan.locations.map((l) => (
                <span className="uc-plan__place" key={l}>
                  {l}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
