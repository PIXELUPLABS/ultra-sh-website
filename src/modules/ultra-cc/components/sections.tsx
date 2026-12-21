import type { ReactNode } from "react";
import { GlyphField } from "@/components/ui/glyph-field";
import { Notch } from "@/components/ui/notch";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { SectionHead } from "@/modules/home-v2/components/section-head";
import { type Card, HDD, HERO, NVME, SECURITY, SUPPORT } from "../data";
import { BillingSwitches } from "./billing";
import { CardIcon } from "./card-icon";
import { PlanPicker } from "./plan-picker";
import { PlanTable } from "./plan-table";

/*
 * The Ultra.cc page's sections, with ultra.cc's copy, on the pricing page's system: the home page's heads, rows and
 * buttons (modules/home-v2/styles/home.css) and the pricing page's heads, labels, hero strip and cream corners
 * (modules/pricing-v2/styles/pricing.css, .pv-*). This page's own rules are .uc-* (styles/ultra-cc.css).
 */

/** 01 · Head (the headline; its side cell left empty), then the glyph strip beside the text and the latest news, so the
    text sits just over the news at the hero's foot. */
export function UltraCcHero() {
  return (
    <section className="hv-section pv-hero uc-hero" aria-labelledby="ultra-cc-title">
      <SectionHead
        className="hv-head--tall pv-head"
        title={
          <SplitHeading as="h1" id="ultra-cc-title" className="split-display hv-title">
            {HERO.title[0]}
            <br />
            {HERO.title[1]}
          </SplitHeading>
        }
      />
      <div className="hv-row">
        {/* the pricing hero's glyph pattern, in the strip's bottom-right corner and reaching up into the head */}
        <div className="pv-hero__strip">
          <div className="pv-hero__pattern" data-glyph-host="" aria-hidden="true">
            <img src={img("home-v2/hero-pattern.webp")} alt="" width={598} height={257} fetchPriority="high" />
            <GlyphField cell={1.1} color="#D0EF0E" hidden />
            <span className="pv-hero__fade pv-hero__fade--y"></span>
            <span className="pv-hero__fade pv-hero__fade--x"></span>
          </div>
        </div>
        <div className="uc-hero__news">
          <p className="hv-head__text uc-hero__text" data-fadein="">
            {HERO.text}
          </p>
          <p className="pv-label">{HERO.news.label}</p>
          <ScrambleButton variant="light" href={HERO.news.href} label={HERO.news.title} target="_blank" rel="noopener noreferrer" />
        </div>
      </div>
    </section>
  );
}

/** a group of plans: head (title | text), then the features and switches beside the storage scale and the chosen plan,
    or (table) beside a table of the plans */
function PlanGroup({ id, group, light, table, initial, className, children }: { id: string; group: typeof HDD; light?: boolean; table?: boolean; initial?: number; className?: string; children?: ReactNode }) {
  return (
    <section className={cx("hv-section uc-plans", light && "pv-light uc-plans--light", className)} id={id} aria-labelledby={`${id}-title`}>
      <SectionHead
        light={light}
        className={cx("pv-head", light ? "pv-head--light" : "hv-head--tall")}
        title={
          <SplitHeading id={`${id}-title`} className="split-display hv-title">
            {group.title}
          </SplitHeading>
        }
        text={group.text}
      />
      <div className={cx("hv-row", light && "hv-row--light")}>
        {/* the features and the switches beside the plan picker, held in view on desktop */}
        <div className="uc-plans__side">
          <div className="uc-plans__stick">
            <ul className="uc-features">
              {group.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <BillingSwitches />
          </div>
        </div>
        {table ? (
          <PlanTable plans={group.plans} storageLabel={group.storageLabel} light={light} />
        ) : (
          <PlanPicker plans={group.plans} storageLabel={group.storageLabel} light={light} initial={initial} />
        )}
      </div>
      {children}
    </section>
  );
}

/** 02 · The HDD plans (Steel chosen at first, the middle of the scale). Cream reaches up into its bottom-left corner. */
export function UltraCcHdd() {
  return (
    <PlanGroup id="hdd" group={HDD} initial={4} className="uc-hdd">
      <div className="pv-notch pv-notch--bl" data-notch-slide="" aria-hidden="true">
        <Notch src="notch-problem.svg" position="bl" />
      </div>
    </PlanGroup>
  );
}

/** 03 · The NVMe plans, on cream, as a table. */
export function UltraCcNvme() {
  return <PlanGroup id="nvme" group={NVME} light table className="uc-nvme" />;
}

/** a section of three cards: head (title), then its label and text beside the cards, or (rows) beside one hairline row
    per item */
function CardsSection({ id, data, light, rows, className, before }: { id: string; data: typeof SUPPORT; light?: boolean; rows?: boolean; className?: string; before?: ReactNode }) {
  return (
    <section className={cx("hv-section uc-cards", light && "pv-light uc-cards--light", className)} aria-labelledby={`${id}-title`}>
      {before}
      <SectionHead
        light={light}
        className={cx("pv-head", light ? "pv-head--light" : "hv-head--tall")}
        title={
          <SplitHeading id={`${id}-title`} className="split-display hv-title">
            {data.title[0]}
            <br />
            <span className="split-dim">{data.title[1]}</span>
          </SplitHeading>
        }
      />
      <div className={cx("hv-row", light && "hv-row--light")}>
        <div className="uc-cards__side">
          <p className="pv-label">{data.label}</p>
          <p className="pv-body">{data.text}</p>
        </div>
        {rows ? (
          <ul className="uc-rows">
            {data.cards.map((c) => (
              <InfoRow key={c.title} card={c} light={light} />
            ))}
          </ul>
        ) : (
          <ul className="uc-cards__items">
            {data.cards.map((c) => (
              <InfoCard key={c.title} card={c} light={light} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function InfoCard({ card, light }: { card: Card; light?: boolean }) {
  return (
    <li className="uc-card">
      <div className="uc-card__top">
        {card.icon && <CardIcon icon={card.icon} />}
        <h3 className="uc-card__title">{card.title}</h3>
      </div>
      <div className="uc-card__foot">
        <p className="pv-body">{card.text}</p>
        <ScrambleButton variant={light ? "ink" : "light"} href={card.button.href} label={card.button.label} target="_blank" rel="noopener noreferrer" className="uc-card__btn" />
      </div>
    </li>
  );
}

/** an item as a row: title | text | its link */
function InfoRow({ card, light }: { card: Card; light?: boolean }) {
  return (
    <li className="uc-row">
      <h3 className="uc-card__title uc-row__title">{card.title}</h3>
      <p className="pv-body uc-row__text">{card.text}</p>
      <ScrambleButton variant={light ? "ink" : "light"} href={card.button.href} label={card.button.label} target="_blank" rel="noopener noreferrer" className="uc-row__btn" />
    </li>
  );
}

/** 04 · Support, on cream. */
export function UltraCcSupport() {
  return <CardsSection id="support" data={SUPPORT} light className="uc-support" />;
}

/** 05 · Security and privacy, as rows. Cream reaches down into its top-left corner. */
export function UltraCcSecurity() {
  return (
    <CardsSection
      id="security"
      data={SECURITY}
      rows
      className="uc-security"
      before={
        <div className="pv-notch pv-notch--tl" aria-hidden="true">
          <Notch src="notch-problem.svg" position="tl" />
        </div>
      }
    />
  );
}
