import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { WHY_COPY, WHY_STATS } from "../../data/why";

/** 07 · Why Ultra.sh (cream): three figures; a lime wave rises in the hovered card (lib/effects/card-wave.ts). */
export function WhySection() {
  return (
    <section
      className="inner-section hp-light hp-why"
      id="why"
      aria-labelledby="why-title"
    >
      <SplitHead
        light
        lead={
          <>
            <Eyebrow label={WHY_COPY.eyebrow} bracket="olive" dark />
            <p className="split-head__text">{WHY_COPY.text}</p>
          </>
        }
      >
        <SplitHeading
          id="why-title"
          className="split-display hp-title"
          indent="2.7em"
        >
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
          <img src={img("home/icon-layers.svg")} alt="" width={39} height={44} />
        </div>
        <div className="hp-why__wave-row" data-wave-row="">
          <canvas
            className="hp-why__wave"
            data-wave=""
            aria-hidden="true"
          ></canvas>
          <ul className="hp-why__cards">
            {WHY_STATS.map((s) => (
              <li className="hp-why__card" key={s.figure} data-wave-tile="">
                <img
                  className="hp-why__icon"
                  src={img("home/node-light.svg")}
                  alt=""
                  width={25.32}
                  height={25.32}
                />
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
      </div>
    </section>
  );
}
