import { Eyebrow } from "@/components/ui/eyebrow";
import { GlyphField } from "@/components/ui/glyph-field";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { route } from "@/lib/utils/route";
import { Corner } from "@/modules/home-v2/components/corner";
import { SectionHead } from "@/modules/home-v2/components/section-head";
import { BALANCE, COMPARE, COMPARE_GROUPS, HERO, SIZES } from "../data";

/*
 * The pricing page's sections (Figma "Pricing", 3279:4290), on the home page's grid and type: its section heads
 * (styles in modules/home-v2/styles/home.css, .hv-head), rows and buttons; this page's own rules are .pv-*
 * (styles/pricing.css).
 */

/** 01 · Head: the eyebrow over the headline, the glyph pattern in the corner under it | the text over the two calls to action
    (Figma 3279:4316). The comparison's cream reaches up into its bottom-left corner. */
export function PricingHero() {
  return (
    <section className="hv-section pv-hero" aria-labelledby="pricing-title">
      <div className="hv-head pv-hero__head">
        <div className="hv-head__main">
          {/* the home hero's glyph pattern in the bottom-right corner, fading out towards its top and its left */}
          <div className="pv-hero__pattern" data-glyph-host="" aria-hidden="true">
            <img src={img("home-v2/hero-pattern.webp")} alt="" width={598} height={257} fetchPriority="high" />
            <GlyphField cell={1.1} color="#D0EF0E" hidden />
            <span className="pv-hero__fade pv-hero__fade--y"></span>
            <span className="pv-hero__fade pv-hero__fade--x"></span>
          </div>
          <Eyebrow label={HERO.eyebrow} bracket="lime" />
          <SplitHeading as="h1" id="pricing-title" className="split-display hv-title pv-hero__title">
            {HERO.title[0]}
            <br />
            {HERO.title[1]}
          </SplitHeading>
        </div>
        <div className="hv-head__side">
          <p className="hv-head__text" data-fadein="">
            {HERO.text}
          </p>
          <div className="pv-hero__ctas">
            <ScrambleButton variant="lime" href={route(HERO.primary.href)} label={HERO.primary.label} />
            <ScrambleButton variant="light" href={route(HERO.secondary.href)} label={HERO.secondary.label} />
          </div>
        </div>
      </div>
      <Corner position="bl" />
    </section>
  );
}

/** the comparison table's mark for none: a dash in a hexagon (Figma "Hex icon / none") */
function NoneMark() {
  return (
    <svg className="pv-hex" viewBox="0 0 23 26" fill="none" role="img" aria-label="Not included">
      <path d="M11.5.5l11 6.33v11.82l-11 6.33-11-6.33V6.83L11.5.5Z" stroke="currentColor" strokeLinejoin="round" className="pv-hex__frame" />
      <path d="M7.71 12.2v1.08h7.58V12.2H7.71Z" fill="currentColor" className="pv-hex__dash" />
    </svg>
  );
}

/** 02 · Every plan side by side; the hovered plan's column turns lime and its square fills (Figma 3279:4426, drawn on
    Essentials). */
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
                    <td key={i}>{c ?? <NoneMark />}</td>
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

/** 03 · The four sizes and their prices; the hovered size's row turns lime (Figma 3279:4621, drawn on small). */
export function PricingSizes() {
  return (
    <section className="hv-section pv-light pv-sizes" aria-labelledby="sizes-title" data-sizes="">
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
          <p className="pv-body">{SIZES.note}</p>
          <div className="hv-cmp__switch pv-sizes__switch" role="group" aria-label="Show prices">
            {SIZES.views.map((v, i) => (
              <button key={v.id} type="button" aria-pressed={i === 0} data-sizes-view={v.id}>
                {v.label}
              </button>
            ))}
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

/** 04 · What runs past a plan, paid from the balance (Figma 3279:4705): how it is topped up | paused sandboxes, starts.
    Cream reaches down into its top-left corner. */
export function PricingBalance() {
  return (
    <section className="hv-section pv-balance" aria-label={BALANCE.label}>
      <div className="hv-row pv-balance__row">
        {/* a glyph glow follows the cursor over each card, as on the home page's performance points (lib/effects/glyph-hover.ts) */}
        <ul className="pv-balance__items" data-glyph-hover="#ffffff" data-glyph-follow="0.08">
          <li className="pv-balance__item pv-balance__side">
            <div className="pv-balance__lead">
              <p className="pv-label">{BALANCE.label}</p>
              <p className="pv-body">{BALANCE.text}</p>
            </div>
            <div className="pv-topup" data-top-up="">
              <div className="pv-topup__amounts" role="group" aria-label="Top-up amount">
                {BALANCE.amounts.map((a, i) => (
                  <button key={a} type="button" aria-pressed={i === 0} data-top-up-amount="">
                    {a}
                  </button>
                ))}
              </div>
              <button type="button" role="switch" aria-checked="true" className="pv-topup__auto" data-top-up-auto="">
                {BALANCE.auto}
                <span className="pv-topup__track" aria-hidden="true"></span>
              </button>
            </div>
          </li>
          {BALANCE.items.map((it) => (
            <li className="pv-balance__item" key={it.label}>
              <p className="pv-label">{it.label}</p>
              <div className="pv-balance__foot">
                <p className="pv-balance__figure">
                  <span>{it.figure}</span>
                  <span className="pv-unit">{it.unit}</span>
                </p>
                <p className="pv-body">{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Corner position="tl" />
    </section>
  );
}
