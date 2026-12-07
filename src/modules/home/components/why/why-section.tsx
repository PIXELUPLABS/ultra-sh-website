import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { cx } from "@/lib/utils/cx";
import { img } from "@/lib/utils/asset";
import { WHY_COPY, WHY_STATS } from "../../data/why";

/** 07 · Why Ultra.sh (cream): three figures; the customers card glows lime, and the glow moves to a hovered card. */
export function WhySection() {
  return (
    <section className="inner-section hp-light hp-why" id="why" aria-labelledby="why-title">
      <SplitHead
        light
        lead={
          <>
            <Eyebrow label={WHY_COPY.eyebrow} bracket="olive" dark />
            <p className="split-head__text">{WHY_COPY.text}</p>
          </>
        }
      >
        <SplitHeading id="why-title" className="split-display hp-title" indent="2.7em">
          We built the cloud
          <br />
          <span className="split-dim hp-why__dim">we wanted.</span>
        </SplitHeading>
      </SplitHead>
      <span className="hp-why__node" aria-hidden="true"></span>
      <div className="hp-why__body">
        <div className="hp-why__lead">
          <p className="hp-mono-lines hp-mono-lines--ink">
            {WHY_COPY.network.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
          <img src={img("home/icon-stack.svg")} alt="" width={40} height={40} />
        </div>
        <ul className="hp-why__cards">
          {WHY_STATS.map((s) => (
            <li className={cx("hp-why__card", s.glow && "hp-why__card--glow")} key={s.figure}>
              {/* the lime glow: shown on the customers card, and on whichever card is hovered */}
              <span className="hp-why__lines" aria-hidden="true">
                <img src={img("home/why-glow-lines.svg")} alt="" loading="lazy" />
              </span>
              <span className="hp-why__glow" aria-hidden="true">
                <span>
                  <img src={img("home/why-glow.svg")} alt="" loading="lazy" />
                </span>
              </span>
              <img className="hp-why__icon" src={img("home/node-light.svg")} alt="" width={25.32} height={25.32} />
              <div className="hp-why__copy">
                <p className="hp-figure">{s.figure}</p>
                <p className="hp-why__caption">
                  <span aria-hidden="true">/</span>
                  <span>
                    <span className="hp-why__label">{s.label}</span>
                    <span className="hp-why__sub">{s.sub}</span>
                  </span>
                </p>
                <p className="hp-why__text">{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
