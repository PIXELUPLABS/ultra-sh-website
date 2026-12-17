import { GlyphField } from "@/components/ui/glyph-field";
import { Notch } from "@/components/ui/notch";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { route } from "@/lib/utils/route";
import { SectionHead } from "@/modules/home-v2/components/section-head";
import { BALANCE, COMPARE, COMPARE_GROUPS, type CompareCell, HERO, PLAN_CARDS, PLANS, PRO, SIZES } from "../data";

/*
 * The pricing page's sections (Figma "Pricing", 3279:4290), on the home page's grid and type: its section heads
 * (styles in modules/home-v2/styles/home.css, .hv-head), rows and buttons; this page's own rules are .pv-*
 * (styles/pricing.css).
 */

/** 01 · Head (eyebrow, headline | text), then the glyph strip beside the two calls to action (Figma 3279:4316). */
export function PricingHero() {
  return (
    <section className="hv-section pv-hero" aria-labelledby="pricing-title">
      <SectionHead
        className="hv-head--tall pv-head"
        title={
          <SplitHeading as="h1" id="pricing-title" className="split-display hv-title pv-hero__title">
            {HERO.title[0]}
            <br />
            {HERO.title[1]}
          </SplitHeading>
        }
        text={HERO.text}
      />
      <div className="hv-row">
        {/* the home hero's glyph pattern, at its size (598 × 257) in the strip's bottom-right corner and reaching up
            into the head, fading out towards its top and its left: the picture until the live field starts
            (lib/glyph-field), which answers the cursor */}
        <div className="pv-hero__strip">
          <div className="pv-hero__pattern" data-glyph-host="" aria-hidden="true">
            <img src={img("home-v2/hero-pattern.webp")} alt="" width={598} height={257} fetchPriority="high" />
            <GlyphField cell={1.1} color="#D0EF0E" hidden />
            <span className="pv-hero__fade pv-hero__fade--y"></span>
            <span className="pv-hero__fade pv-hero__fade--x"></span>
          </div>
        </div>
        <div className="pv-hero__ctas">
          <ScrambleButton variant="lime" href={route(HERO.primary.href)} label={HERO.primary.label} />
          <ScrambleButton variant="light" href={route(HERO.secondary.href)} label={HERO.secondary.label} />
        </div>
      </div>
    </section>
  );
}

/** 02 · The plans: what a fee buys | Starter, Essentials and Pro's tiers (Figma 3279:4338). Cream reaches up into its
    bottom-left corner. */
export function PricingPlans() {
  return (
    <section className="hv-section pv-plans" id="plans" aria-label="Plans">
      <div className="pv-plans__row">
        <div className="pv-plans__side">
          <p className="pv-label">{PLANS.label}</p>
          <p className="pv-body">{PLANS.note}</p>
        </div>
        {PLAN_CARDS.map((p) => (
          <article className="pv-plan" key={p.name}>
            <div className="pv-plan__top">
              <PlanHead name={p.name} price={p.price} />
              <dl className="pv-plan__rows">
                {p.rows.map((r) => (
                  <div className="pv-plan__row" key={r.label}>
                    <dt>{r.label}</dt>
                    <dd className={cx(r.none && "is-none")}>{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <ScrambleButton variant="light" label={p.button} className="pv-plan__btn" />
          </article>
        ))}
        <article className="pv-plan pv-plan--pro">
          <div className="pv-plan__top">
            <PlanHead name={PRO.name} price={PRO.price} />
            <table className="pv-plan__tiers">
              <thead>
                <tr>
                  {PRO.columns.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PRO.tiers.map((t) => (
                  <tr key={t[0]}>
                    {t.map((v, i) => (
                      <td key={i}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ScrambleButton variant="light" label={PRO.button} className="pv-plan__btn" />
        </article>
      </div>
      <div className="pv-notch pv-notch--bl" data-notch-slide="" aria-hidden="true">
        <Notch src="notch-problem.svg" position="bl" />
      </div>
    </section>
  );
}

function PlanHead({ name, price }: { name: string; price: string }) {
  return (
    <div className="pv-plan__head">
      <h3 className="pv-plan__name">{name}</h3>
      <p className="pv-plan__price">
        <span>{price}</span>
        <span className="pv-unit">/ month</span>
      </p>
    </div>
  );
}

/** the comparison table's marks: a check, or a dash for none (Figma "Hex icon / check", "/ none") */
function HexMark({ on }: { on: boolean }) {
  return (
    <svg className={cx("pv-hex", !on && "is-none")} viewBox="0 0 23 26" fill="none" role="img" aria-label={on ? "Included" : "Not included"}>
      <path d="M11.5.5l11 6.33v11.82l-11 6.33-11-6.33V6.83L11.5.5Z" stroke="currentColor" strokeLinejoin="round" className="pv-hex__frame" />
      {on ? (
        <path d="M10.42 14.46l4.98-4.98.77.77-5.75 5.74-3.45-3.45.77-.76 2.68 2.68Z" fill="currentColor" />
      ) : (
        <path d="M7.71 12.2v1.08h7.58V12.2H7.71Z" fill="currentColor" className="pv-hex__dash" />
      )}
    </svg>
  );
}

const cell = (c: CompareCell) => (c === true ? <HexMark on /> : c === null ? <HexMark on={false} /> : c);

/** 03 · Every plan side by side (Figma 3279:4426). */
export function PricingCompare() {
  return (
    <section className="hv-section pv-light pv-compare" id="compare" aria-labelledby="compare-title">
      <SectionHead
        light
        className="pv-head pv-head--light"
        title={
          <SplitHeading id="compare-title" className="split-display hv-title" indent>
            {COMPARE.title}
            <br />
            <span className="split-dim">{COMPARE.dim}</span>
          </SplitHeading>
        }
        text={COMPARE.text}
      />
      <div className="pv-compare__frame">
        <table className="pv-compare__table">
          <colgroup>
            <col className="pv-compare__col-label" />
            {COMPARE.plans.map((p) => (
              <col key={p.name} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className="pv-compare__plan-label">
                {COMPARE.planLabel}
              </th>
              {COMPARE.plans.map((p) => (
                <th scope="col" key={p.name}>
                  <span className="pv-compare__plan">{p.name}</span>
                  <span className="pv-compare__price">{p.price}</span>
                </th>
              ))}
            </tr>
          </thead>
          {COMPARE_GROUPS.map((g) => (
            <tbody key={g.title}>
              <tr className="pv-compare__group">
                <th scope="colgroup" colSpan={7}>
                  {g.title}
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {r.cells.map((c, i) => (
                    <td key={i}>{cell(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="pv-compare__note">{COMPARE.note}</p>
    </section>
  );
}

/** 04 · The four sizes and their prices (Figma 3279:4621). */
export function PricingSizes() {
  return (
    <section className="hv-section pv-light pv-sizes" aria-labelledby="sizes-title">
      <SectionHead
        light
        className="pv-head pv-head--light"
        title={
          <SplitHeading id="sizes-title" className="split-display hv-title" indent>
            {SIZES.title}
            <br />
            <span className="split-dim">{SIZES.dim}</span>
          </SplitHeading>
        }
        text={SIZES.text}
      />
      <div className="hv-row hv-row--light">
        <div className="pv-sizes__side">
          <ul className="pv-sizes__facts">
            {SIZES.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="pv-sizes__foot">
            <p className="pv-body">{SIZES.note}</p>
            <ScrambleButton variant="ink" href={route(SIZES.button.href)} label={SIZES.button.label} className="pv-sizes__btn" />
          </div>
        </div>
        <div className="pv-sizes__main">
          <table className="pv-sizes__table">
            <thead>
              <tr>
                {SIZES.columns.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SIZES.rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((v, i) => (i === 0 ? <th key={i} scope="row">{v}</th> : <td key={i}>{v}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** 05 · What runs past a plan, from the balance (Figma 3279:4705). Cream reaches down into its top-left corner. */
export function PricingBalance() {
  return (
    <section className="hv-section pv-balance" aria-labelledby="balance-title">
      <div className="pv-notch pv-notch--tl" aria-hidden="true">
        <Notch src="notch-problem.svg" position="tl" />
      </div>
      <SectionHead
        className="hv-head--tall pv-head"
        title={
          <SplitHeading id="balance-title" className="split-display hv-title" indent>
            {BALANCE.title}
            <br />
            <span className="split-dim">{BALANCE.dim}</span>
          </SplitHeading>
        }
        text={BALANCE.text}
      />
      <div className="hv-row">
        <div className="pv-balance__side">
          <p className="pv-label">{BALANCE.label}</p>
          <p className="pv-body">{BALANCE.note}</p>
        </div>
        {/* a glyph glow follows the cursor over each card, as on the home page's performance points (lib/effects/glyph-hover.ts) */}
        <ul className="pv-balance__items" data-glyph-hover="#ffffff" data-glyph-follow="0.08">
          {BALANCE.items.map((it) => (
            <li className="pv-balance__item" key={it.label}>
              <p className="pv-label">{it.label}</p>
              <div className="pv-balance__foot">
                <p className="pv-balance__figure">
                  <span>{it.figure}</span>
                  <span className="pv-unit">{it.unit}</span>
                </p>
                <p className="pv-body pv-balance__text">{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
