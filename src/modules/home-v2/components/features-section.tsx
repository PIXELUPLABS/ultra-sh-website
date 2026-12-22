import { Eyebrow } from "@/components/ui/eyebrow";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { route } from "@/lib/utils/route";
import { COMING_SOON, FEATURE_ITEMS, FEATURES, RUNNERS } from "../data";
import { Corner } from "./corner";
import { FEATURE_ART } from "./feature-art";
import { SectionHead } from "./section-head";

/**
 * 03 · Features: a list of features (what's coming at its end) beside the open one's panel (effects.ts switches
 * them), then the GitHub Actions row (Figma 3549:844). The cream section below reaches up into its corner.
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
          <div className="hv-feat__list" role="tablist" aria-label="Features" aria-orientation="vertical" data-feature-list="">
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
              >
                {/* the icon in grey, and in lime while its feature is open */}
                <span className="hv-feat__icon">
                  <img src={img(`home-v2/feat-${f.icon}.svg`)} alt="" width={28} height={31} />
                  <img src={img(`home-v2/feat-${f.icon}-on.svg`)} alt="" width={28} height={31} />
                </span>
                <span>{f.label}</span>
              </button>
            ))}
          </div>
          {/* what's coming, as the list's last rows; below 900px they move under the open feature (styles/responsive.css) */}
          <ul className="hv-feat__soon">
            {COMING_SOON.map((c) => (
              <li className="hv-feat__soon-item" key={c.title}>
                <img src={img(`home-v2/feat-${c.icon}.svg`)} alt="" width={28} height={31} />
                <span>{c.title}</span>
                <span className="hv-feat__tag">{FEATURES.coming}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="hv-feat__main">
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
              {/* the feature's illustration (components/feature-art.tsx) */}
              <div className="hv-art" aria-hidden="true">
                {FEATURE_ART[f.icon]?.()}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="hv-row hv-runners">
        <div className="hv-runners__copy">
          <Eyebrow label={RUNNERS.eyebrow} bracket="lime" />
          <div className="hv-runners__text">
            <h3 className="hv-runners__title">{RUNNERS.title}</h3>
            <p>{RUNNERS.text}</p>
          </div>
        </div>
        <div className="hv-runners__side">
          <ScrambleButton variant="light" href={route(RUNNERS.cta.href)} label={RUNNERS.cta.label} className="hv-runners__btn" />
        </div>
      </div>
      <Corner position="bl" />
    </section>
  );
}
