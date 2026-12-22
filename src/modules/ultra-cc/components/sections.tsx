import type { CSSProperties, ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { GlyphField } from "@/components/ui/glyph-field";
import { Notch } from "@/components/ui/notch";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { FaqList } from "@/modules/compare-e2b/components/faq-list";
import { SectionHead } from "@/modules/home-v2/components/section-head";
import { APPS, type Card, ESSENTIAL, FAQ, HERO, METALIUX, NVME, PLANS, type PlanGroupData, POINTS, SUPPORT, UPGRADE, VPS } from "../data";
import { BillingSwitches, PriceDifference } from "./billing";
import { CardIcon } from "./card-icon";
import { Stars } from "./stars";
import { PlanPicker } from "./plan-picker";
import { PlanTable } from "./plan-table";

/*
 * The Ultra.cc page's sections (copy: ../data.ts), on the pricing page's system: the home page's heads, rows and
 * buttons (modules/home-v2/styles/home.css) and the pricing page's heads, labels, hero pattern and cream corners
 * (modules/pricing-v2/styles/pricing.css, .pv-*). This page's own rules are .uc-* (styles/ultra-cc.css).
 */

const OUT = { target: "_blank", rel: "noopener noreferrer" };

/** a section's head: the headline's lines, the ones from `dim` on in grey, and its text */
function Head({ id, lines, dim = lines.length, text, light }: { id: string; lines: string[]; dim?: number; text: ReactNode; light?: boolean }) {
  return (
    <SectionHead
      light={light}
      className={cx("pv-head", light ? "pv-head--light" : "hv-head--tall")}
      title={
        <SplitHeading id={id} className="split-display hv-title">
          {lines.map((line, i) => (
            <span key={line} className={cx(i >= dim && "split-dim")}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </SplitHeading>
      }
      text={text}
    />
  );
}

/** a card's mark in the home hero's style, grey and turning lime while the card is hovered, and its label */
function CardTop({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="uc-point__top">
      <span className="hv-proof__icon">
        <img src={img(`home-v2/proof-${icon}.svg`)} alt="" width={28} height={31} />
        <img src={img(`home-v2/proof-${icon}-on.svg`)} alt="" width={28} height={31} />
      </span>
      <p className="pv-label">{label}</p>
    </div>
  );
}

/** 01 · The page's h1 (small) over the display headline, the glyph pattern under them; beside them the text, the two
    buttons. Then four points in a row, as the home hero's proof cards. */
export function UltraCcHero() {
  return (
    <section className="hv-section pv-hero uc-hero" aria-labelledby="ultra-cc-title">
      <div className="uc-hero__box">
        <div className="uc-hero__main">
          {/* the pricing hero's glyph pattern, in the bottom-right corner, breaking up towards the top and left */}
          <div className="pv-hero__pattern" data-glyph-host="" aria-hidden="true" style={{ "--uc-dissolve": `url("${img("home-v2/ultra-cc-dissolve.svg")}")` } as CSSProperties}>
            <img src={img("home-v2/hero-pattern.webp")} alt="" width={598} height={257} fetchPriority="high" />
            <GlyphField cell={0.952} color="#D0EF0E" hidden />
          </div>
          <Eyebrow as="h1" id="ultra-cc-title" label={HERO.eyebrow} bracket="lime" />
          <SplitHeading as="p" className="split-display uc-hero__title">
            {HERO.title[0]}
            <br />
            <span className="split-dim">{HERO.title[1]}</span>
          </SplitHeading>
        </div>
        <div className="uc-hero__side">
          <p className="hv-head__text" data-fadein="">
            {HERO.text}
          </p>
          <div className="uc-hero__ctas">
            <ScrambleButton variant="lime" href={HERO.primary.href} label={HERO.primary.label} />
            <ScrambleButton variant="light" href={HERO.secondary.href} label={HERO.secondary.label} />
          </div>
        </div>
      </div>
      <ul className="uc-points">
        {POINTS.map((p) => (
          <li className="hv-proof uc-point" key={p.label}>
            <CardTop icon={p.icon} label={p.label} />
            <div className="hv-proof__copy">
              <p className="hv-proof__title" data-proof-title="once">
                {p.title}
              </p>
              <p className="hv-proof__text">{p.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** a range of plans beside its name (unless the section's headline already says it), what it is, and the switches */
function PlanRow({ group, named, light, switches, children }: { group: PlanGroupData; named?: boolean; light?: boolean; switches?: boolean; children: ReactNode }) {
  return (
    <div className={cx("hv-row", light && "hv-row--light")}>
      <div className="uc-plans__side">
        <div className="uc-plans__lead">
          <div className="uc-range">
            {named && <h3 className="uc-card__title">{group.name}</h3>}
            <p className="pv-body">
              <strong>{group.lead}</strong>
              {named && ` ${group.text}`}
            </p>
          </div>
          {switches && <BillingSwitches />}
        </div>
      </div>
      <div className="uc-plans__main">{children}</div>
    </div>
  );
}

/** 02 · Plans: Metaliux first (the range to pick) on the storage scale, then Essential as a table, what a little more
    buys, and how upgrading works. Cream reaches up into its bottom-left corner. */
export function UltraCcPlans() {
  return (
    <section className="hv-section uc-plans uc-hdd" id="plans" aria-labelledby="plans-title">
      <Head id="plans-title" lines={[PLANS.title]} text={PLANS.text} />
      <PlanRow group={METALIUX} named switches>
        <PlanPicker plans={METALIUX.plans} />
      </PlanRow>
      <PlanRow group={ESSENTIAL} named>
        <PlanTable plans={ESSENTIAL.plans} />
        <p className="uc-nudge">
          {ESSENTIAL.nudge.text[0]}
          <PriceDifference from={ESSENTIAL.nudge.from} to={ESSENTIAL.nudge.to} />
          {ESSENTIAL.nudge.text[1]}
        </p>
        <div className="uc-row">
          <h3 className="uc-card__title">{UPGRADE.title}</h3>
          <p className="pv-body uc-row__text">{UPGRADE.text}</p>
          <ScrambleButton variant="light" href={UPGRADE.button.href} label={UPGRADE.button.label} {...OUT} className="uc-row__btn" />
        </div>
      </PlanRow>
      <div className="pv-notch pv-notch--bl" data-notch-slide="" aria-hidden="true">
        <Notch src="notch-problem.svg" position="bl" />
      </div>
    </section>
  );
}

/** 03 · The NVMe plans, on cream, as a table; every plan's small print under it. */
export function UltraCcNvme() {
  return (
    <section className="hv-section uc-plans pv-light uc-plans--light uc-nvme" id="nvme" aria-labelledby="nvme-title">
      <Head id="nvme-title" lines={[NVME.name]} text={NVME.text} light />
      <PlanRow group={NVME} light switches>
        <PlanTable plans={NVME.plans} light />
      </PlanRow>
      <p className="uc-note uc-note--row">{PLANS.note}</p>
    </section>
  );
}

/** 04 · The apps by name, grouped, then the six things that come with them. Cream reaches down into its top-left corner. */
export function UltraCcApps() {
  return (
    <section className="hv-section uc-apps" id="apps" aria-labelledby="apps-title">
      <div className="pv-notch pv-notch--tl" aria-hidden="true">
        <Notch src="notch-problem.svg" position="tl" />
      </div>
      <Head id="apps-title" lines={APPS.title} dim={2} text={APPS.text} />
      <div className="hv-row">
        <div className="uc-cards__side">
          <ScrambleButton variant="light" href={APPS.all.href} label={APPS.all.label} {...OUT} />
          <p className="pv-body">
            {APPS.missing.text}{" "}
            <a className="uc-link" href={APPS.missing.link.href} {...OUT}>
              {APPS.missing.link.label}
            </a>
          </p>
        </div>
        <dl className="uc-apps__groups">
          {APPS.groups.map((g) => (
            <div className="uc-apps__group" key={g.label}>
              <dt>
                {g.label}
                {g.tag && <span className="uc-apps__tag">{g.tag}</span>}
              </dt>
              <dd>
                <ul>
                  {g.apps.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {/* what they share, at the foot of the left column (under the cards once stacked) | the six */}
      <div className="hv-row">
        <ul className="uc-perks">
          {APPS.perks.map((p) => (
            <li className="uc-perk" key={p.label}>
              <CardTop icon={p.icon} label={p.label} />
              <div className="uc-perk__copy">
                <h3 className="uc-point__title">{p.title}</h3>
                <p className="pv-body">
                  {p.text}
                  {p.link && (
                    <>
                      {" "}
                      <a className="uc-link" href={p.link.href} {...OUT}>
                        {p.link.label}
                      </a>
                    </>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="uc-cards__side uc-perks__side">
          <p className="uc-note">{APPS.note}</p>
        </div>
      </div>
    </section>
  );
}

/** 05 · Ultra.cc beside a VPS, in five rows. */
export function UltraCcVps() {
  return (
    <section className="hv-section uc-vps" id="how-it-works" aria-labelledby="vps-title">
      <Head id="vps-title" lines={VPS.title} dim={1} text={VPS.text} />
      {/* the note and its button at the foot of the left column (under the table once stacked) | the table */}
      <div className="hv-row">
        <div className="uc-vps__frame">
          <table className="uc-vps__table">
            <thead>
              <tr>
                <td></td>
                {VPS.columns.map((c) => (
                  <th scope="col" key={c}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {VPS.rows.map(([label, ours, theirs]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{ours}</td>
                  <td>{theirs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="uc-cards__side uc-vps__side">
          <p className="pv-body">{VPS.note}</p>
          <ScrambleButton variant="light" href={VPS.link.href} label={VPS.link.label} {...OUT} />
        </div>
      </div>
    </section>
  );
}

function InfoCard({ card }: { card: Card }) {
  return (
    <li className="uc-card">
      <div className="uc-card__top">
        <CardIcon icon={card.icon} />
        <p className="pv-label">{card.label}</p>
        <h3 className="uc-card__title">{card.title}</h3>
      </div>
      <div className="uc-card__foot">
        <p className="pv-body">{card.text}</p>
        <ScrambleButton variant="ink" href={card.button.href} label={card.button.label} {...OUT} className="uc-card__btn" />
      </div>
    </li>
  );
}

/** 06 · Support, on cream: four ways to get help, a row of facts, then the reviews. */
export function UltraCcSupport() {
  const { reviews } = SUPPORT;
  return (
    <section className="hv-section pv-light uc-cards--light uc-support" id="support" aria-labelledby="support-title">
      <Head id="support-title" lines={SUPPORT.title} dim={1} text={SUPPORT.text} light />
      <ul className="uc-cards__items">
        {SUPPORT.cards.map((c) => (
          <InfoCard key={c.label} card={c} />
        ))}
      </ul>
      {/* the note in the left column (under the facts once stacked) | the three facts, in the cards' columns */}
      <div className="uc-facts">
        <ul className="uc-facts__list">
          {SUPPORT.facts.map((f) => (
            <li className="pv-body" key={f.strong}>
              <strong>{f.strong}</strong> {f.text}
              {f.link && (
                <>
                  {" "}
                  <a className="uc-link" href={f.link.href} {...OUT}>
                    {f.link.label}
                  </a>
                  .
                </>
              )}
            </li>
          ))}
        </ul>
        <p className="pv-body uc-facts__note">{SUPPORT.note}</p>
      </div>
      {/* the score, its button at the foot | what reviewers say, a line each: the topic, then the quote */}
      <div className="uc-reviews">
        <div className="uc-reviews__score">
          <p className="uc-reviews__figure">{reviews.score}</p>
          <Stars rating={reviews.rating} />
          <p className="pv-body">{reviews.text}</p>
          <ScrambleButton variant="ink" href={reviews.button.href} label={reviews.button.label} {...OUT} />
        </div>
        <ul className="uc-reviews__list">
          {reviews.quotes.map((q) => (
            <li className="uc-review" key={q.text}>
              <div className="uc-review__topic">
                <CardIcon icon={q.icon} />
                <span className="pv-label">{q.label}</span>
              </div>
              <blockquote className="uc-review__quote">
                <p>“{q.text}”</p>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** 07 · The questions, as the compare pages' accordion: every answer is in the page, closed ones hidden by CSS. */
export function UltraCcFaq() {
  return (
    <section className="hv-section uc-faq" id="faq" aria-labelledby="faq-title">
      <Head
        id="faq-title"
        lines={FAQ.title}
        dim={1}
        text={
          <>
            {FAQ.text}{" "}
            <a className="uc-link" href={FAQ.link.href} {...OUT}>
              {FAQ.link.label}
            </a>
            .
          </>
        }
      />
      <FaqList items={FAQ.items} />
    </section>
  );
}
