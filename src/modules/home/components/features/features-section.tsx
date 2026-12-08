import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { cx } from "@/lib/utils/cx";
import { img } from "@/lib/utils/asset";
import { COMING_SOON, FEATURES, FEATURES_COPY } from "../../data/features";

/** 04 · Features (cream): six features in a 3 × 2 grid (a lime wave rises in the hovered one, lib/effects/card-wave.ts), then three that are coming. */
export function FeaturesSection() {
  return (
    <section
      className="inner-section hp-light hp-feat"
      id="features"
      aria-labelledby="feat-title"
    >
      <SplitHead
        light
        lead={
          <>
            <Eyebrow label={FEATURES_COPY.eyebrow} bracket="olive" dark />
            <p className="split-head__text">{FEATURES_COPY.text}</p>
          </>
        }
      >
        <SplitHeading id="feat-title" className="split-display hp-title" indent>
          Everything an <span className="split-dim">agent</span>
          <br />
          <span className="split-dim">needs to do real work.</span>
        </SplitHeading>
      </SplitHead>
      <div className="hp-feat__body">
        <div className="hp-feat__wave-row" data-wave-row="">
          <canvas
            className="hp-feat__wave"
            data-wave=""
            aria-hidden="true"
          ></canvas>
          <ul className="hp-feat__grid">
            {FEATURES.map((f) => (
              <li className="hp-feat__card" key={f.label} data-wave-tile="">
                <p
                  className={cx(
                    "hp-feat__label",
                    f.strong && "hp-feat__label--strong",
                  )}
                >
                  <img
                    src={img("home/node-light.svg")}
                    alt=""
                    width={25.32}
                    height={25.32}
                  />
                  {f.label}
                </p>
                <div className="hp-feat__copy">
                  <h3 className="hp-feat__title">{f.title}</h3>
                  <p
                    className={cx(
                      "hp-feat__text",
                      f.strong && "hp-feat__text--strong",
                    )}
                  >
                    {f.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="hp-feat__body hp-feat__body--soon">
        <ul className="hp-feat__soon">
          {COMING_SOON.map((f) => (
            <li className="hp-feat__soon-item" key={f.title}>
              <p className="hp-feat__soon-title">
                {f.title}
                <span className="hp-tag">{FEATURES_COPY.coming}</span>
              </p>
              <p className="hp-feat__soon-text">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <p className="hp-feat__note">{FEATURES_COPY.note}</p>
    </section>
  );
}
