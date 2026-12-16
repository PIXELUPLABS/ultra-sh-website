import { Notch } from "@/components/ui/notch";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { route } from "@/lib/utils/route";
import { COMING_SOON, FEATURE_ITEMS, FEATURES } from "../data";
import { FEATURE_ART } from "./feature-art";
import { SectionHead } from "./section-head";

/**
 * 03 · Features: a list of features beside the open one's panel (effects/feature-tabs.ts switches them), a
 * grid backdrop, and what's coming (Figma 3213:19111). The cream section below reaches up into its corner.
 */
export function FeaturesSection() {
  return (
    <section className="hv-section hv-feat" id="features" aria-labelledby="feat-title">
      <SectionHead
        className="hv-head--tall hv-head--perf"
        title={
          <SplitHeading id="feat-title" className="split-display hv-title hv-feat__heading" indent>
            {FEATURES.title}
            <br />
            <span className="split-dim">{FEATURES.dim}</span>
          </SplitHeading>
        }
        text={FEATURES.text}
      />
      <div className="hv-row hv-feat__body" data-feature-tabs="">
        <div className="hv-feat__side">
          <div className="hv-feat__list" role="tablist" aria-label="Features" aria-orientation="vertical">
            {FEATURE_ITEMS.map((f, i) => (
              <button
                key={f.label}
                type="button"
                role="tab"
                id={`feat-tab-${i}`}
                aria-controls={`feat-panel-${i}`}
                aria-selected={i === FEATURES.active}
                tabIndex={i === FEATURES.active ? 0 : -1}
                className={cx("hv-feat__tab", i === FEATURES.active && "is-on")}
                data-feature-tab=""
                data-scramble-hover=""
              >
                {/* the icon in grey, and in lime while its feature is open */}
                <span className="hv-feat__icon">
                  <img src={img(`home-v2/feat-${f.icon}.svg`)} alt="" width={28} height={31} />
                  <img src={img(`home-v2/feat-${f.icon}-on.svg`)} alt="" width={28} height={31} />
                </span>
                {/* the label morphs on hover, as the nav's links do (lib/motion/scramble.ts), through letters in its
                    own case so it keeps its size ("SDK" in capitals, the rest in lowercase) */}
                <span data-scramble-hover-text="" data-scramble-chars={/[a-z]/.test(f.label) ? "ultrash" : "ULTRASH"}>
                  {f.label}
                </span>
              </button>
            ))}
          </div>
          {/* what's coming, under the list: on desktop the three share the column's remaining height; below 900px
              they move under the open feature (styles/responsive.css) */}
          <ul className="hv-feat__soon">
            {COMING_SOON.map((c) => (
              <li className="hv-feat__soon-item" key={c.title} data-scramble-hover="">
                <div className="hv-feat__soon-top">
                  <img src={img(`home-v2/feat-${c.icon}.svg`)} alt="" width={28} height={31} />
                  <span className="hv-feat__tag">{FEATURES.coming}</span>
                </div>
                <div className="hv-feat__soon-copy">
                  {/* morphs on hover, as the tabs above do, through letters in its own case */}
                  <p className="hv-feat__soon-title">
                    <span data-scramble-hover-text="" data-scramble-chars="ultrash">
                      {c.title}
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="hv-feat__main">
          <div className="hv-feat__panels">
            {FEATURE_ITEMS.map((f, i) => (
              <div
                key={f.label}
                className="hv-feat__panel"
                role="tabpanel"
                id={`feat-panel-${i}`}
                aria-labelledby={`feat-tab-${i}`}
                hidden={i !== FEATURES.active}
                data-feature-panel=""
              >
                <div className="hv-feat__panel-head">
                  <div className="hv-feat__copy">
                    <h3 className="hv-feat__title">{f.title}</h3>
                    <p className="hv-feat__text" data-fadein="">{f.text}</p>
                  </div>
                  <ScrambleButton variant="light" href={route(FEATURES.learnMore.href)} label={FEATURES.learnMore.label} srContext={`about ${f.label}`} className="hv-feat__btn" />
                </div>
                {/* the feature's illustration on the grid (components/feature-art.tsx) */}
                <div className="hv-feat__grid hv-art" aria-hidden="true">
                  <div className="hv-art__stage">{FEATURE_ART[f.icon]?.()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* the cream corner of the section below, with its band out to the window's left edge: it slides in from
          the left as it comes into view (effects.ts) */}
      <div className="hv-feat__notch" data-notch-slide="" aria-hidden="true">
        <Notch src="notch-problem.svg" position="bl" />
      </div>
    </section>
  );
}
